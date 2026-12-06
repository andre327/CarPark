import { Test, TestingModule } from '@nestjs/testing';
import { CarService } from './car.service';
import { beforeEach, describe, it, expect, jest } from '@jest/globals';
import { CarController } from './car.controller';

describe('CarController', () => {
  let controller: CarController;

  const mockCarService = {
    create: jest.fn(),
    findAll: jest.fn(),
    findOne: jest.fn(),
    update: jest.fn(),
    remove: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [CarController],
      providers: [
        {
          provide: CarService,
          useValue: mockCarService,
        },
      ],
    }).compile();

    controller = module.get<CarController>(CarController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});