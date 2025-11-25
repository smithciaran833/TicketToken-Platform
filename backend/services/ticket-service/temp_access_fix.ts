    const logEntry: AccessLog = {
      id: `access-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      staffId,
      action,
      resource,
      timestamp: new Date(),
      success,
      ...(context?.gateId && { gateId: context.gateId }),
      ...(context?.eventId && { eventId: context.eventId }),
      ...(context?.ipAddress && { ipAddress: context.ipAddress }),
      ...(context?.userAgent && { userAgent: context.userAgent })
    };
    
    this.logAccess(logEntry);
