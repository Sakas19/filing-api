import { Test, TestingModule } from '@nestjs/testing';
import { FilingsController } from './filings.controller';

describe('FilingsController', () => {
  let controller: FilingsController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [FilingsController],
    }).compile();

    controller = module.get<FilingsController>(FilingsController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
