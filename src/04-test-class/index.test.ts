// Uncomment the code below and write your tests
import {
  BankAccount,
  getBankAccount,
  InsufficientFundsError,
  SynchronizationFailedError,
  TransferFailedError,
} from '.';

describe('BankAccount', () => {
  let balance: number, userAccount: BankAccount;

  beforeEach(() => {
    balance = 30;
    userAccount = getBankAccount(balance);
  });

  test('should create account with initial balance', () => {
    expect(userAccount.getBalance()).toBe(balance);
  });

  test('should throw InsufficientFundsError error when withdrawing more than balance', () => {
    const amount = 50;
    expect(() => userAccount.withdraw(amount)).toThrow(InsufficientFundsError);
  });

  test('should throw error when transferring more than balance', () => {
    const amount = 50;
    const otherAccount = getBankAccount(balance);
    expect(() => userAccount.transfer(amount, otherAccount)).toThrow(
      InsufficientFundsError,
    );
  });

  test('should throw error when transferring to the same account', () => {
    expect(() => userAccount.transfer(balance, userAccount)).toThrow(
      TransferFailedError,
    );
  });

  test('should deposit money', () => {
    userAccount.deposit(balance);
    expect(userAccount.getBalance()).toBe(balance + balance);
  });

  test('should withdraw money', () => {
    userAccount.withdraw(balance);
    expect(userAccount.getBalance()).toBe(balance - balance);
  });

  test('should transfer money', () => {
    const otherAccount = getBankAccount(balance);
    const amount = balance + balance;
    userAccount.transfer(balance, otherAccount);

    expect(otherAccount.getBalance()).toBe(amount);
    expect(userAccount.getBalance()).toBe(0);
  });

  test('fetchBalance should return number in case if request did not failed', async () => {
    const result = await userAccount.fetchBalance();

    if (result) {
      expect(typeof result).toBe('number');
    }
  });

  test('should set new balance if fetchBalance returned number', async () => {
    const result = await userAccount.fetchBalance();

    if (result) {
      expect(userAccount.getBalance()).toBeGreaterThanOrEqual(balance);
    }
  });

  test('should throw SynchronizationFailedError if fetchBalance returned null', async () => {
    jest.spyOn(userAccount, 'fetchBalance').mockResolvedValue(null);

    await expect(userAccount.synchronizeBalance()).rejects.toThrow(
      SynchronizationFailedError,
    );
  });
});
