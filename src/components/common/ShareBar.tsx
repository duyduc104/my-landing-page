import {
  FaFacebookF,
  FaXTwitter,
  FaPinterestP,
  FaEnvelope,
} from 'react-icons/fa6';

interface ShareBarProps {
  title: string;
  className?: string;
}

export default function ShareBar({ title, className = '' }: ShareBarProps) {
  const currentUrl = encodeURIComponent(window.location.href);
  const encodedTitle = encodeURIComponent(title);

  const shareLinks = [
    {
      href: `https://www.facebook.com/sharer/sharer.php?u=${currentUrl}`,
      className: 'fb',
      icon: <FaFacebookF />,
      label: 'Facebook',
    },
    {
      href: `https://twitter.com/intent/tweet?url=${currentUrl}&text=${encodedTitle}`,
      className: 'tw',
      icon: <FaXTwitter />,
      label: 'X (Twitter)',
    },
    {
      href: `https://pinterest.com/pin/create/button/?url=${currentUrl}&description=${encodedTitle}`,
      className: 'pin',
      icon: <FaPinterestP />,
      label: 'Pinterest',
    },
    {
      href: `mailto:?subject=${encodedTitle}&body=${currentUrl}`,
      className: 'mail',
      icon: <FaEnvelope />,
      label: 'Email',
    },
  ];

  return (
    <div className={`share ${className}`.trim()}>
      {shareLinks.map((item) => (
        <a
          key={item.className}
          className={item.className}
          href={item.href}
          target="_blank"
          rel="noreferrer"
          aria-label={`Chia sẻ qua ${item.label}`}
        >
          {item.icon}
        </a>
      ))}
    </div>
  );
}
