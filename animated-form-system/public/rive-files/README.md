# Rive Avatar Files

This directory should contain your Rive animation files (.riv) for the avatar character.

## Creating Your Rive Avatar

To create a custom avatar animation:

1. **Go to [Rive Editor](https://rive.app/)**
2. **Create or import your character**
3. **Set up a State Machine with the following states:**
   - `idle` (0): Default breathing/blinking animation
   - `watching` (1): Eyes follow the input field
   - `typing` (2): Excited/active reaction while user types
   - `password_mode` (3): Cover eyes/look away animation
   - `success` (4): Celebration/happy dance
   - `error` (5): Sad/concerned reaction
   - `loading` (6): Waiting/patience animation

4. **Configure State Machine:**
   - Name: `State Machine 1`
   - Input: `state` (Number type)
   - Create transitions between states based on the `state` input value (0-6)

5. **Export your animation:**
   - File → Export → Runtime (.riv)
   - Place the file in this directory
   - Name it `avatar.riv` or update the `riveFile` prop in your form component

## State Mapping

The default state mapping is:
```typescript
{
  idle: 0,
  watching: 1,
  typing: 2,
  password_mode: 3,
  success: 4,
  error: 5,
  loading: 6,
}
```

You can customize this mapping by passing a custom `stateConfig` to the `AvatarCharacter` component.

## Alternative: Using Emoji Fallback

If you don't have a Rive file, the system will automatically fall back to emoji animations:
- 😊 idle
- 👀 watching
- ✍️ typing
- 🙈 password_mode
- 🎉 success
- 😢 error
- ⏳ loading

## Sample Rive Files

You can find free Rive animations at:
- [Rive Community](https://rive.app/community/)
- [Rive Examples](https://github.com/rive-app/rive-examples)

## Tips

- Keep animations lightweight (< 500KB) for better performance
- Test on mobile devices to ensure smooth playback
- Use simple, clear expressions that users can easily understand
- Ensure smooth transitions between states for better UX
