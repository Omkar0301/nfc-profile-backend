import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Profile, ProfileDocument } from './profile.schema';
import { CreateProfileDto } from './dto/create-profile.dto';
import { UpdateProfileDto } from './dto/update-profile.dto';
import { nanoid } from 'nanoid';

@Injectable()
export class ProfilesService {
  constructor(
    @InjectModel(Profile.name)
    private readonly profileModel: Model<ProfileDocument>,
  ) {}
  async create(dto: CreateProfileDto) {
    const profileId = nanoid(8);

    const createdProfile = new this.profileModel({
      profileId,
      ...dto,
    });

    return createdProfile.save();
  }

  async get(profileId: string) {
    const profile = await this.profileModel.findOne({ profileId }).lean();
    if (!profile) throw new NotFoundException('Profile not found');
    return profile;
  }

  async getAll() {
    return this.profileModel.find().lean();
  }

  async update(profileId: string, dto: UpdateProfileDto) {
    const updated = await this.profileModel.findOneAndUpdate(
      { profileId },
      dto,
      { new: true },
    );

    if (!updated) throw new NotFoundException('Profile not found');
    return updated;
  }

  async delete(profileId: string) {
    const deleted = await this.profileModel.findOneAndDelete({ profileId });
    if (!deleted) throw new NotFoundException('Profile not found');
    return deleted;
  }
}
