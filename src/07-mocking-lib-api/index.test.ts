// Uncomment the code below and write your tests
import axios from 'axios';
import { throttledGetDataFromApi } from './index';

jest.mock('axios');
jest.mock('lodash', () => ({
  throttle: jest.fn((fn) => fn),
}));
const mockGet = jest.fn();
const mockCreate = axios.create as jest.Mock;

describe('throttledGetDataFromApi', () => {
  const testRequest = '/post';

  beforeEach(() => {
    jest.clearAllMocks();
    mockCreate.mockReturnValue({ get: mockGet });
  });

  test('should create instance with provided base url', async () => {
    mockGet.mockResolvedValue({ data: null });

    await throttledGetDataFromApi(testRequest);

    expect(axios.create).toHaveBeenCalledWith({
      baseURL: 'https://jsonplaceholder.typicode.com',
    });
  });

  test('should perform request to correct provided url', async () => {
    mockGet.mockResolvedValue({ data: null });

    await throttledGetDataFromApi(testRequest);

    expect(mockGet).toHaveBeenCalledWith(testRequest);
  });

  test('should return response data', async () => {
    const response = { name: 'User', age: 2 };
    mockGet.mockResolvedValue({ data: response });

    const result = await throttledGetDataFromApi(testRequest);
    expect(result).toEqual(response);
  });
});
