# Authentication UI Component

A modern, production-ready authentication UI component with glassmorphism design and comprehensive features.

## Features

- **Glassmorphism Design**: Modern frosted glass effect with subtle gradients
- **Password Visibility Toggle**: Show/hide password functionality
- **Loading States**: Visual feedback during form submission
- **Error Handling**: Comprehensive error display with animations
- **Social Login**: Ready-to-use social login buttons
- **Responsive Layout**: Works on all device sizes
- **Accessibility**: Proper ARIA attributes and semantic HTML
- **Smooth Animations**: Micro-interactions for enhanced UX

## Props

| Prop | Type | Description |
|------|------|-------------|
| `mode` | `'signin' \| 'signup'` | Determines which form to show |
| `onSubmit` | `Function` | Callback when form is submitted |
| `loading` | `Boolean` | Shows loading state on submit button |
| `error` | `String` | Error message to display |
| `onSocialLogin` | `Function` | Callback for social login buttons |
| `onToggleMode` | `Function` | Callback to switch between sign in/up |

## Usage

```jsx
import AuthUI from '../src/components/AuthUI';

function MyComponent() {
  const handleSubmit = (formData) => {
    // Handle form submission
    console.log(formData);
  };

  const handleSocialLogin = (provider) => {
    // Handle social login
    console.log(`Logging in with ${provider}`);
  };

  const handleToggleMode = () => {
    // Switch between sign in/up
    console.log('Toggle mode');
  };

  return (
    <AuthUI 
      mode="signin"
      onSubmit={handleSubmit}
      loading={false}
      error={null}
      onSocialLogin={handleSocialLogin}
      onToggleMode={handleToggleMode}
    />
  );
}
```

## Customization

The component uses Tailwind CSS classes that can be customized by modifying:

- Color palette (indigo/purple gradient by default)
- Glassmorphism effect (backdrop blur and transparency)
- Border radius and shadows
- Spacing and typography

## Security Considerations

- Password fields use `type="password"` by default
- Form submissions should be handled securely
- Social login implementations require proper OAuth setup
- Client-side validation should be supplemented with server-side validation