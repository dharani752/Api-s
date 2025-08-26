import { IsNumber, IsString, IsOptional } from 'class-validator';

export class createDTO {
  @IsString()
  Name: string;

  @IsString()
  Country_Code: string;

  @IsNumber()
  Phone_no: number;

  @IsString()
  @IsOptional()
  Country: string;
}
