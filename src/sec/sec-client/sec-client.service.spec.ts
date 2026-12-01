import { Test, TestingModule } from '@nestjs/testing';
import { SecClientService } from './sec-client.service';

describe('SecClientService', () => {
  let service: SecClientService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [SecClientService],
    }).compile();

    service = module.get<SecClientService>(SecClientService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
