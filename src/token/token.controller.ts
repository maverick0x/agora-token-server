import { BadRequestException, Controller, Get, Query } from '@nestjs/common';
import { TokenService } from './token.service';
import { Role } from 'src/enum/role.enum';
import { ConfigService } from '@nestjs/config';

@Controller('token')
export class TokenController {
  constructor(private readonly tokenService: TokenService, private readonly configService: ConfigService) { }

  @Get('rtc')
  getRtcToken(
    @Query('channel') channelName: string,
    @Query('userId') userId: string,
    @Query('role') role: Role = Role.PUBLISHER,
    @Query('expires') expires?: string, // in seconds, optional
  ) {
    // UserId should be assigned and managed by the server
    // Client should not be allowed to set arbitrary userId
    // Example: use a UUID or database-generated ID of the current authenticated user
    if (!userId) {
      throw new BadRequestException('userId is required');
    }

    if (!channelName) {
      throw new BadRequestException('channelName is required');
    }

    const expiresIn = expires ? Number(expires) : undefined;

    const token = this.tokenService.generateRtcToken(
      channelName,
      userId,
      role,
      expiresIn,
    );

    return {
      appId: this.configService.get<string>('AGORA_APP_ID', ''),
      rtcToken: token,
      channelName,
      userId,
      role,
      expiresIn: expiresIn || this.configService.get('TOKEN_EXPIRATION_SECONDS', 3600),
    };
  }

  @Get('rtm')
  getRtmToken(
    @Query('userId') userId: string,
    @Query('expires') expires?: string, // in seconds, optional
  ) {
    // UserId should be assigned and managed by the server
    // Client should not be allowed to set arbitrary userId
    // Example: use a UUID or database-generated ID of the current authenticated user
    if (!userId) {
      throw new BadRequestException('userId is required');
    }

    const expiresIn = expires ? Number(expires) : undefined;

    const token = this.tokenService.generateRtmToken(
      userId,
      expiresIn,
    );

    return {
      appId: this.configService.get<string>('AGORA_APP_ID', ''),
      rtmToken: token,
      userId,
      expiresIn: expiresIn || this.configService.get('TOKEN_EXPIRATION_SECONDS', 3600),
    };
  }
}
