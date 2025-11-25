export interface TicketCore {
  name: "ticket_core";
  version: "0.1.0";
  address: string;
  metadata: {
    name: "ticket_core";
    version: "0.1.0";
    spec: "0.1.0";
  };
  instructions: Array<{
    name: string;
    discriminator: number[];
    accounts: Array<{
      name: string;
      isMut: boolean;
      isSigner: boolean;
    }>;
    args: Array<{
      name: string;
      type: string;
    }>;
  }>;
  accounts: Array<{
    name: string;
    discriminator: number[];
    type: {
      kind: "struct";
      fields: Array<{
        name: string;
        type: string;
      }>;
    };
  }>;
}
