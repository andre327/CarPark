import { Test, TestingModule } from '@nestjs/testing';
import { ClientService } from './client.service';
import { beforeEach, describe, it, expect, jest } from '@jest/globals';
import { ClientController } from './client.controller';

describe('ClientController', () => {
  let controller: ClientController;

  const mockClientService = {
    create: jest.fn(),
    findAll: jest.fn(),
    findOne: jest.fn(),
    update: jest.fn(),
    remove: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [ClientController],
      providers: [
        {
          provide: ClientService,
          useValue: mockClientService,
        },
      ],
    }).compile();

    controller = module.get<ClientController>(ClientController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});