const LinkedList = require('../src/linkedList');

test('append adds elements to the end', () => {
  const list = new LinkedList();
  list.append(1);
  list.append(2);
  expect(list.toArray()).toEqual([1, 2]);
});

test('prepend adds elements to the beginning', () => {
  const list = new LinkedList();
  list.append(2);
  list.prepend(1);
  expect(list.toArray()).toEqual([1, 2]);
});

test('insertAt inserts at specific index', () => {
  const list = new LinkedList();
  list.append(1);
  list.append(3);
  list.insertAt(2, 1);
  expect(list.toArray()).toEqual([1, 2, 3]);
});

test('removeAt removes element at index', () => {
  const list = new LinkedList();
  list.append(1);
  list.append(2);
  list.append(3);
  expect(list.removeAt(1)).toBe(2);
  expect(list.toArray()).toEqual([1, 3]);
});

test('find returns the node with matching value', () => {
  const list = new LinkedList();
  list.append(10);
  list.append(20);
  expect(list.find(20).value).toBe(20);
});

test('size returns correct length', () => {
  const list = new LinkedList();
  list.append(1);
  list.append(2);
  expect(list.size()).toBe(2);
});
