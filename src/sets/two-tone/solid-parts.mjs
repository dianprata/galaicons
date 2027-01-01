// Keep each Solid path intact. Its subpaths can include transparent cutouts,
// while neighboring paths can overlap and need independent even-odd fills.
const bodyFirst = new Set(`
  graphics-card car-key hospital truck truck-fast usb-stick ram erase-ai
  scan-card scan-document scan-heart scan-object bug ladybug cash-on-delivery
  speedboat ship chef-hat cupcake cooking-pot cheese taco rice-bowl drumstick
  eggplant broccoli graduation-cap school pencil-cup pipette pharmacy saline-spray
  apartment church mosque factory desk table-lamp sink shuttlecock bowling
  boxing-glove hockey-stick palm-tree bonsai mushroom lotus island hills
  waterfall dog bee snail turtle
  delivery-scooter binoculars image-resize tap-and-hold
  user-clock user-shield user-message user-lock user-star user-crown user-tag user-pin user-mail
  contract-lock wifi-lock list-filter prompt-play prompt-history scan-eye scan-target
  repository tea-bag pear peach orange-slice highlighter fountain-pen glue telescope
  inhaler cottage basketball-hoop shrimp
`.trim().split(/\s+/));

export default function solidParts({ id, solid }) {
  if (bodyFirst.has(id)) return { light: solid[0], dark: solid.slice(1) };

  switch (id) {
    // Keep the foreground cutouts legible over the lighter supporting parts.
    case 'monitor':
    case 'api':
    case 'video-keyframe':
    case 'file-archive':
    case 'playing-cards':
    case 'rainbow':
      return { light: solid.slice(1), dark: solid[0] };
    case 'swimming':
    case 'trash':
    case 'payment-terminal':
    case 'toilet':
    case 'skateboard':
    case 'medal':
      return { light: solid.at(-1), dark: solid.slice(0, -1) };
    case 'wristwatch': // Paint the dial over both straps.
    case 'face-scan':
    case 'user-off':
    case 'locate-off':
    case 'ear-off':
    case 'low-vision':
    case 'git-tag':
      return { light: solid.slice(0, -1), dark: solid.at(-1) };
    case 'barbell':
    case 'watch-history':
    case 'timer-reset':
    case 'server-clock':
    case 'server-lock':
    case 'savings-goal':
    case 'balance-scale':
    case 'utensils':
    case 'forest':
    case 'dragonfly':
    case 'megaphone-off':
      return { light: solid.slice(0, 2), dark: solid.slice(2) };
    case 'usb-c': // The cable sits behind the connector housing.
    case 'ring-light':
      // The ring covers the top of its stand along the exact Solid curve.
      return { light: solid.slice(2), dark: solid.slice(0, 2) };
    case 'cable': {
      const [wire, left, right, tip, plug] = solid;
      return { light: [wire, tip, plug], dark: [left, right] };
    }
    case 'chart-bar-grouped': {
      // Repeat the same color order in both pairs of bars.
      const [a, b, c, d, ...bases] = solid;
      return { light: [b, d], dark: [a, c, ...bases] };
    }
    case 'drag-and-drop':
    case 'users-shield':
    case 'users-chat':
    case 'users-heart':
    case 'lighthouse':
    case 'drill':
    case 'skyscraper': {
      const [first, body, ...rest] = solid;
      return { light: body, dark: [first, ...rest] };
    }
    case 'loading-dock': {
      const [building, parcel, base] = solid;
      return { light: [building, base], dark: parcel };
    }
    case 'bed': {
      const [headboard, pillows, mattress, feet] = solid;
      return { light: mattress, dark: [headboard, pillows, feet] };
    }
  }
}
