import reverse from '../src/index.js';

test('reverse', () => {
  expect(reverse('hello')).toEqual('olleh');
  expect(reverse('')).toEqual('');
});

// Добавим больше тестов для лучшего покрытия
describe('reverse function', () => {
  test('reverses normal string', () => {
    expect(reverse('hello world')).toBe('dlrow olleh');
    expect(reverse('JavaScript')).toBe('tpircSavaJ');
  });

  test('reverses string with spaces', () => {
    expect(reverse('  hello  ')).toBe('  olleh  ');
  });

  test('reverses string with special characters', () => {
    expect(reverse('!@#$%')).toBe('%$#@!');
  });

  test('returns empty string for empty input', () => {
    expect(reverse('')).toBe('');
  });
});
