import {
  IsIn,
  IsInt,
  IsOptional,
  IsString,
  Max,
  Min,
  IsNotEmpty,
} from 'class-validator';

export class UpdateTarefaDto {
  @IsOptional()
  @IsString()
  @IsNotEmpty()
  titulo?: string;

  @IsOptional()
  @IsString()
  descricao?: string;

  @IsOptional()
  @IsString()
  @IsIn(['aberta', 'em_andamento', 'concluida'])
  status?: string;

  @IsOptional()
  @IsInt()
  @Min(1)
  @Max(5)
  prioridade?: number;
}
