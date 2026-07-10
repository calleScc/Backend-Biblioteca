import { Test, TestingModule } from '@nestjs/testing';
import { MultasController } from './multas.controller';
import { MultasService } from './multas.service';

describe('MultasController', () => {
  let controller: MultasController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [MultasController],
      providers: [MultasService],
    }).compile();

    controller = module.get<MultasController>(MultasController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
