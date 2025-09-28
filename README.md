# @mayankjha07/modern-icons

A modern icon pack for web and app development.

## Installation

```bash
npm install @mayankjha07/modern-icons
```

## Usage

### React/Vite (with a build step)

```jsx
import { HomeIcon } from '@mayankjha07/modern-icons';
import { FacebookIcon } from '@mayankjha07/modern-icons/social';
import { CloudIcon } from '@mayankjha07/modern-icons/system-designs';

function App() {
  return (
    <div>
      <HomeIcon />
      <FacebookIcon />
      <CloudIcon />
    </div>
  );
}

export default App;
```

### Direct HTML (using raw SVG files)

```html
<!-- Example for a main icon -->
<img src="node_modules/@mayankjha07/modern-icons/icons/Outline/Normal/Home.svg" alt="Home Icon" />

<!-- Example for a social icon -->
<img src="node_modules/@mayankjha07/modern-icons/Social-icons/Outline/Normal/Facebook.svg" alt="Facebook Icon" />

<!-- Example for a system design icon -->
<img src="node_modules/@mayankjha07/modern-icons/System-Designs-Icon/Outline/Normal/Cloud.svg" alt="Cloud Icon" />
```

## Granular Folder Structure

Icons are organized into a granular folder structure:

- **Main Icons**: `icons/{Style}/{Type}/`
- **Social Icons**: `Social-icons/{Style}/{Type}/`
- **System Design Icons**: `System-Designs-Icon/{Style}/{Type}/`

Where:
- `{Style}` can be `Colored`, `Filled`, or `Outline`.
- `{Type}` can be `Normal`, `Badge`, `Round`, or `Square`.

**Note**: For dynamic component usage (e.g., `<Icon style="filled" type="round" />`), a build process is required to convert the raw SVGs into components. This is a planned feature.

## License

MIT License
