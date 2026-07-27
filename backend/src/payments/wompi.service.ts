import { Injectable, Logger } from '@nestjs/common';
import axios from 'axios';

@Injectable()
export class WompiService {
  private readonly logger = new Logger(WompiService.name);
  private readonly base = process.env.WOMPI_API_BASE || 'https://sandbox.wompi.co/v1';
  private readonly privateKey = process.env.WOMPI_PRIVATE_KEY || '';

  async createTransaction(payload: any) {
    if (!this.privateKey) {
      this.logger.warn('WOMPI_PRIVATE_KEY not set, simulating payment creation');
      return {
        id: `sim_${Date.now()}`,
        status: 'APPROVED',
        raw: payload,
        attemptedWompi: false,
        message: 'Wompi no configurado. Pago simulado localmente.',
      };
    }

    const url = `${this.base}/transactions`;
    const headers = { Authorization: `Bearer ${this.privateKey}` };
    const resp = await axios.post(url, payload, { headers });
    return {
      ...resp.data,
      attemptedWompi: true,
      message: 'Se intentó conectar a Wompi.',
    };
  }

  verifySignature(rawBody: string, signature: string) {
    const secret = process.env.WOMPI_WEBHOOK_SECRET;
    if (!secret) return true; // if no secret configured accept
    const crypto = require('crypto');
    const expected = crypto.createHmac('sha256', secret).update(rawBody).digest('hex');
    return expected === signature;
  }
}
