import {
  Controller,
  Post,
  Body,
  Get,
  Param,
  Put,
  NotFoundException,
  Delete,
} from '@nestjs/common';
import { ProfilesService } from './profiles.service';
import { CreateProfileDto } from './dto/create-profile.dto';
import { UpdateProfileDto } from './dto/update-profile.dto';
import { BaseResponseDto } from '../common/dto/base-response.dto';

@Controller('profiles')
export class ProfilesController {
  constructor(private readonly profilesService: ProfilesService) {}

  @Post('create')
  async create(@Body() dto: CreateProfileDto) {
    const profile = await this.profilesService.create(dto);
    return new BaseResponseDto({
      data: profile,
      message: 'Profile created successfully',
    });
  }

  @Get()
  async getAll() {
    const profiles = await this.profilesService.getAll();
    return new BaseResponseDto({
      data: profiles,
    });
  }

  @Get(':profileId')
  async get(@Param('profileId') profileId: string) {
    const profile = await this.profilesService.get(profileId);
    if (!profile) {
      throw new NotFoundException('Profile not found');
    }
    return new BaseResponseDto({
      data: profile,
    });
  }

  @Put(':profileId')
  async update(
    @Param('profileId') profileId: string,
    @Body() dto: UpdateProfileDto,
  ) {
    const updatedProfile = await this.profilesService.update(profileId, dto);
    if (!updatedProfile) {
      throw new NotFoundException('Profile not found');
    }
    return new BaseResponseDto({
      data: updatedProfile,
      message: 'Profile updated successfully',
    });
  }

  @Delete(':profileId')
  async delete(@Param('profileId') profileId: string) {
    const deleted = await this.profilesService.delete(profileId);
    if (!deleted) {
      throw new NotFoundException('Profile not found');
    }
    return new BaseResponseDto({
      data: deleted,
      message: 'Profile deleted successfully',
    });
  }
}
