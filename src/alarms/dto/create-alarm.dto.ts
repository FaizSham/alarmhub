import {
  IsDateString,
  IsInt,
  IsNotEmpty,
  IsString,
  Max,
  MaxLength,
  Min,
} from 'class-validator';

export class CreateAlarmDto {
  // Alarm id. The upper limit is the biggest number an INT column holds.
  @IsInt()
  @Min(0)
  @Max(2147483647)
  alid!: number;

  // Alarm code is one byte in SECS/GEM, so 0 to 255.
  @IsInt()
  @Min(0)
  @Max(255)
  alcd!: number;

  @IsString()
  @IsNotEmpty()
  @MaxLength(255)
  altx!: string;

  // Text such as 2026-12-27T14:30:00Z
  @IsDateString()
  occurredAt!: string;
}
