/** Kids pick a picture from this list. No uploads, ever, so no photo of a child is stored. */
export const KID_AVATARS = {
  fox: '🦊', owl: '🦉', frog: '🐸', turtle: '🐢', bee: '🐝', otter: '🦦',
  panda: '🐼', whale: '🐳', dino: '🦕', octopus: '🐙', ladybug: '🐞', hedgehog: '🦔',
} as const
export type KidAvatar = keyof typeof KID_AVATARS
export function isKidAvatar(v: unknown): v is KidAvatar {
  return typeof v === 'string' && Object.prototype.hasOwnProperty.call(KID_AVATARS, v)
}
export function avatarEmoji(v: string): string {
  return isKidAvatar(v) ? KID_AVATARS[v] : '🌱'
}
