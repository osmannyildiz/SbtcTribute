export const pluralify = (count: number, singular: string, plural: string) => {
  return count === 1
    ? count.toString() + " " + singular
    : count.toString() + " " + plural;
};
