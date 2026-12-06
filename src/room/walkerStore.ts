/**
 * Where the avatar is. Module state, so it survives leaving the room and
 * coming back (and stays out of the URL).
 */
export const walker = {
  /** Distance along the walk path, 0..PATH_LENGTH. */
  d: 4.1,
  /** Facing: 1 = right, -1 = left. */
  dir: 1 as 1 | -1,
};
