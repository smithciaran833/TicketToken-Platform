use anchor_lang::prelude::*;

declare_id!("RevSpLitTer1111111111111111111111111111111");

#[program]
pub mod revenue_splitter {
    use super::*;

    pub fn initialize(_ctx: Context<Initialize>) -> Result<()> {
        msg!("TicketToken Revenue Splitter initialized successfully!");
        Ok(())
    }

    pub fn configure_splits(
        ctx: Context<ConfigureSplits>,
        platform_bp: u16,
        artist_bp: u16,
        venue_bp: u16,
    ) -> Result<()> {
        require!(
            platform_bp + artist_bp + venue_bp == 10000,
            ErrorCode::InvalidSplitTotal
        );

        let config = &mut ctx.accounts.config;
        config.platform_bp = platform_bp;
        config.artist_bp = artist_bp;
        config.venue_bp = venue_bp;
        config.platform_wallet = ctx.accounts.platform_wallet.key();
        config.artist_wallet = ctx.accounts.artist_wallet.key();
        config.venue_wallet = ctx.accounts.venue_wallet.key();
        config.bump = ctx.bumps.config;

        msg!("Revenue splits configured: Platform {}%, Artist {}%, Venue {}%", 
             platform_bp as f64 / 100.0, artist_bp as f64 / 100.0, venue_bp as f64 / 100.0);
        Ok(())
    }

    pub fn split_payment(
        ctx: Context<SplitPayment>,
        amount: u64,
    ) -> Result<()> {
        let config = &ctx.accounts.config;

        let platform_amount = (amount * config.platform_bp as u64) / 10000;
        let artist_amount = (amount * config.artist_bp as u64) / 10000;
        let venue_amount = amount - platform_amount - artist_amount;

        // Transfer to platform
        if platform_amount > 0 {
            anchor_lang::solana_program::program::invoke(
                &anchor_lang::solana_program::system_instruction::transfer(
                    &ctx.accounts.payer.key(),
                    &config.platform_wallet,
                    platform_amount,
                ),
                &[
                    ctx.accounts.payer.to_account_info(),
                    ctx.accounts.platform_wallet.to_account_info(),
                ],
            )?;
        }

        // Transfer to artist
        if artist_amount > 0 {
            anchor_lang::solana_program::program::invoke(
                &anchor_lang::solana_program::system_instruction::transfer(
                    &ctx.accounts.payer.key(),
                    &config.artist_wallet,
                    artist_amount,
                ),
                &[
                    ctx.accounts.payer.to_account_info(),
                    ctx.accounts.artist_wallet.to_account_info(),
                ],
            )?;
        }

        // Transfer to venue
        if venue_amount > 0 {
            anchor_lang::solana_program::program::invoke(
                &anchor_lang::solana_program::system_instruction::transfer(
                    &ctx.accounts.payer.key(),
                    &config.venue_wallet,
                    venue_amount,
                ),
                &[
                    ctx.accounts.payer.to_account_info(),
                    ctx.accounts.venue_wallet.to_account_info(),
                ],
            )?;
        }

        msg!("Payment split: Platform {} lamports, Artist {} lamports, Venue {} lamports", 
             platform_amount, artist_amount, venue_amount);
        Ok(())
    }

    pub fn process_resale(
        ctx: Context<ProcessResale>,
        price: u64,
        royalty_bp: u16,
    ) -> Result<()> {
        let config = &ctx.accounts.config;

        let platform_amount = (price * config.platform_bp as u64) / 10000;
        let royalty_amount = (price * royalty_bp as u64) / 10000;
        let seller_amount = price - platform_amount - royalty_amount;

        // Transfer platform fee
        if platform_amount > 0 {
            anchor_lang::solana_program::program::invoke(
                &anchor_lang::solana_program::system_instruction::transfer(
                    &ctx.accounts.buyer.key(),
                    &config.platform_wallet,
                    platform_amount,
                ),
                &[
                    ctx.accounts.buyer.to_account_info(),
                    ctx.accounts.platform_wallet.to_account_info(),
                ],
            )?;
        }

        // Transfer artist royalty
        if royalty_amount > 0 {
            anchor_lang::solana_program::program::invoke(
                &anchor_lang::solana_program::system_instruction::transfer(
                    &ctx.accounts.buyer.key(),
                    &config.artist_wallet,
                    royalty_amount,
                ),
                &[
                    ctx.accounts.buyer.to_account_info(),
                    ctx.accounts.artist_wallet.to_account_info(),
                ],
            )?;
        }

        // Transfer to seller
        if seller_amount > 0 {
            anchor_lang::solana_program::program::invoke(
                &anchor_lang::solana_program::system_instruction::transfer(
                    &ctx.accounts.buyer.key(),
                    &ctx.accounts.seller.key(),
                    seller_amount,
                ),
                &[
                    ctx.accounts.buyer.to_account_info(),
                    ctx.accounts.seller.to_account_info(),
                ],
            )?;
        }

        msg!("Resale processed: Platform {} lamports, Artist royalty {} lamports, Seller {} lamports", 
             platform_amount, royalty_amount, seller_amount);
        Ok(())
    }
}

#[derive(Accounts)]
pub struct Initialize {}

#[derive(Accounts)]
pub struct ConfigureSplits<'info> {
    #[account(
        init,
        payer = authority,
        space = 8 + 2 + 2 + 2 + 32 + 32 + 32 + 1,
        seeds = [b"config"],
        bump
    )]
    pub config: Account<'info, SplitConfig>,

    #[account(mut)]
    pub authority: Signer<'info>,

    /// CHECK: Platform wallet
    pub platform_wallet: AccountInfo<'info>,

    /// CHECK: Artist wallet
    pub artist_wallet: AccountInfo<'info>,

    /// CHECK: Venue wallet
    pub venue_wallet: AccountInfo<'info>,

    pub system_program: Program<'info, System>,
}

#[derive(Accounts)]
pub struct SplitPayment<'info> {
    #[account(seeds = [b"config"], bump = config.bump)]
    pub config: Account<'info, SplitConfig>,

    #[account(mut)]
    pub payer: Signer<'info>,

    /// CHECK: Platform wallet
    #[account(mut)]
    pub platform_wallet: AccountInfo<'info>,

    /// CHECK: Artist wallet
    #[account(mut)]
    pub artist_wallet: AccountInfo<'info>,

    /// CHECK: Venue wallet
    #[account(mut)]
    pub venue_wallet: AccountInfo<'info>,

    pub system_program: Program<'info, System>,
}

#[derive(Accounts)]
pub struct ProcessResale<'info> {
    #[account(seeds = [b"config"], bump = config.bump)]
    pub config: Account<'info, SplitConfig>,

    #[account(mut)]
    pub buyer: Signer<'info>,

    /// CHECK: Seller
    #[account(mut)]
    pub seller: AccountInfo<'info>,

    /// CHECK: Platform wallet
    #[account(mut)]
    pub platform_wallet: AccountInfo<'info>,

    /// CHECK: Artist wallet
    #[account(mut)]
    pub artist_wallet: AccountInfo<'info>,

    pub system_program: Program<'info, System>,
}

#[account]
pub struct SplitConfig {
    pub platform_bp: u16,        // Platform fee in basis points
    pub artist_bp: u16,          // Artist fee in basis points
    pub venue_bp: u16,           // Venue fee in basis points
    pub platform_wallet: Pubkey, // Platform wallet address
    pub artist_wallet: Pubkey,   // Artist wallet address
    pub venue_wallet: Pubkey,    // Venue wallet address
    pub bump: u8,                // PDA bump
}

#[error_code]
pub enum ErrorCode {
    #[msg("Split percentages must total exactly 10000 basis points")]
    InvalidSplitTotal,
}
