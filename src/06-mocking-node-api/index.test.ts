// Uncomment the code below and write your tests
import { readFileAsynchronously, doStuffByTimeout, doStuffByInterval } from '.';

let callback = jest.fn();
const delay = 500;

describe('doStuffByTimeout', () => {
  beforeAll(() => {
    jest.useFakeTimers();
  });

  afterAll(() => {
    jest.useRealTimers();
  });

  beforeEach(() => {
    jest.spyOn(global, 'setTimeout');
    callback = jest.fn();
  });

  test('should set timeout with provided callback and timeout', () => {
    doStuffByTimeout(callback, delay);

    expect(setTimeout).toHaveBeenCalledWith(callback, delay);
  });

  test('should call callback only after timeout', () => {
    doStuffByTimeout(callback, delay);

    expect(callback).not.toHaveBeenCalled();
    jest.runAllTimers();

    expect(callback).toHaveBeenCalled();
  });
});

describe('doStuffByInterval', () => {
  beforeAll(() => {
    jest.useFakeTimers();
  });

  afterAll(() => {
    jest.useRealTimers();
  });

  beforeEach(() => {
    jest.spyOn(global, 'setInterval');
    callback = jest.fn();
  });

  test('should set interval with provided callback and timeout', () => {
    doStuffByInterval(callback, delay);

    expect(setInterval).toHaveBeenCalledWith(callback, delay);
  });

  test('should call callback multiple times after multiple intervals', () => {
    doStuffByInterval(callback, delay);
    expect(callback).not.toHaveBeenCalled();

    jest.advanceTimersByTime(delay);
    expect(callback).toHaveBeenCalled();

    jest.advanceTimersByTime(delay * 2);
    expect(callback).toHaveBeenCalledTimes(3);
  });
});

jest.mock('fs', () => ({
  existsSync: jest.fn(),
}));

jest.mock('fs/promises', () => ({
  readFile: jest.fn(),
}));

jest.mock('path', () => ({
  join: jest.fn().mockImplementation((...args) => args.join('\\')),
}));

import { existsSync } from 'fs';
import { readFile } from 'fs/promises';
import { join } from 'path';

describe('readFileAsynchronously', () => {
  const badPath = 'ignore';
  const validPath = '.gitignore';
  const fileContent = 'my test content';

  test('should call join with pathToFile', async () => {
    (existsSync as jest.Mock).mockReturnValue(false);

    await readFileAsynchronously(badPath);

    expect(join).toHaveBeenCalledWith(__dirname, badPath);
  });

  test('should return null if file does not exist', async () => {
    (existsSync as jest.Mock).mockReturnValue(false);

    const result = await readFileAsynchronously(badPath);

    expect(result).toBeNull();
    expect(readFile).not.toHaveBeenCalled();
  });

  test('should return file content if file exists', async () => {
    (existsSync as jest.Mock).mockReturnValue(true);
    (readFile as jest.Mock).mockResolvedValue(fileContent);

    const joinedPath = join(__dirname, validPath);

    const result = await readFileAsynchronously(validPath);

    expect(readFile).toHaveBeenCalledWith(joinedPath);
    expect(result).toBe(fileContent);
  });
});
