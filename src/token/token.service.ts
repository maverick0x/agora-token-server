import { Injectable, NotFoundException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { RtcRole, RtcTokenBuilder, RtmTokenBuilder } from 'agora-token';
import { Role } from 'src/enum/role.enum';

@Injectable()
export class TokenService {
  constructor(private readonly configService: ConfigService) { }

  generateRtcToken(
    channelName: string,
    userId: string,
    role: Role = Role.PUBLISHER,
    expirationInSeconds?: number,
  ): string {
    const appId = this.configService.get<string>('AGORA_APP_ID');
    const appCertificate = this.configService.get<string>('AGORA_APP_CERTIFICATE');

    if (!appId || !appCertificate) {
      throw new NotFoundException('Agora App ID or Certificate not configured');
    }

    const finalExpiration =
      expirationInSeconds ||
      this.configService.get<number>('TOKEN_EXPIRATION_SECONDS', 3600);

    const rtcRole = role === Role.PUBLISHER ? RtcRole.PUBLISHER : RtcRole.SUBSCRIBER;

    return RtcTokenBuilder.buildTokenWithUid(
      appId,
      appCertificate,
      channelName,
      userId,
      rtcRole,
      finalExpiration,
      finalExpiration,
    );
  }

  generateRtmToken(
    userId: string,
    expirationInSeconds?: number,
  ): string {
    const appId = this.configService.get<string>('AGORA_APP_ID');
    const appCertificate = this.configService.get<string>('AGORA_APP_CERTIFICATE');

    if (!appId || !appCertificate) {
      throw new NotFoundException('Agora App ID or Certificate not configured');
    }

    const finalExpiration =
      expirationInSeconds ||
      this.configService.get<number>('TOKEN_EXPIRATION_SECONDS', 3600);

    return RtmTokenBuilder.buildToken(
      appId,
      appCertificate,
      userId,
      finalExpiration,
    );
  }
}