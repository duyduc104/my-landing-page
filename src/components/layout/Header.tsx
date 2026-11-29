import { useState, type FormEvent } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import {
  FaLocationDot,
  FaPhone,
  FaMagnifyingGlass,
  FaAngleDown,
  FaBars,
} from 'react-icons/fa6';
import { site, tel } from '@/config/site';
import { mainNav } from '@/config/navigation';
import type { NavItem } from '@/types';

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchBarOpen, setSearchBarOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const { pathname } = useLocation();
  const navigate = useNavigate();

  // Kiểm tra mục menu có đang active hay không
  const isNavActive = (item: NavItem): boolean => {
    if (item.to === pathname) return true;
    if (item.to !== '/' && pathname.startsWith(item.to + '/')) return true;
    if (item.children?.some((child) => child.to === pathname)) return true;
    return false;
  };

  // Xử lý gửi biểu mẫu tìm kiếm
  const handleSearchSubmit = (e: FormEvent) => {
    e.preventDefault();
    const query = searchQuery.trim();
    if (query) {
      navigate(`/tim-kiem?s=${encodeURIComponent(query)}`);
      setSearchBarOpen(false);
    }
  };

  const handleLinkClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header className="site-header">
      {/* Top decorative stripe */}
      <div className="topline" />

      {/* Brand & Contact Info Bar */}
      <div className="brand container">
        <Link to="/" className="brand__logo" aria-label={site.name}>
          <img
            src={site.logo}
            alt={site.name}
            onError={(e) => {
              if (e.currentTarget.src !== site.logoRemote) {
                e.currentTarget.src = site.logoRemote;
              }
            }}
          />
        </Link>

        <div className="brand__text">
          <strong>{site.name}</strong>
          <span>Tư vấn, thiết kế, thi công xây mới, sửa chữa cải tạo nhà ở, văn phòng... trọn gói</span>
        </div>

        <ul className="brand__info">
          <li>
            <FaLocationDot />
            <span>
              Địa chỉ VP: <b>{site.address}</b>
            </span>
          </li>
          <li>
            <FaPhone />
            <span>
              Hotline: <b>{site.hotline}</b>
            </span>
          </li>
        </ul>
      </div>

      {/* Main Navigation Bar */}
      <nav className="nav" aria-label="Menu chính">
        <div className="container nav__inner">
          {/* Mobile hamburger button */}
          <button
            className="nav__burger"
            aria-label="Mở menu"
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <FaBars /> Menu
          </button>

          {/* Navigation Links */}
          <ul className={`menu ${mobileMenuOpen ? 'is-open' : ''}`}>
            {mainNav.map((item) => {
              const hasSub = Boolean(item.children && item.children.length > 0);
              const active = isNavActive(item);

              return (
                <li
                  key={item.label}
                  className={`${hasSub ? 'has-sub' : ''} ${active ? 'is-active' : ''}`}
                >
                  <NavLink to={item.to} end onClick={handleLinkClick}>
                    {item.label}
                    {hasSub && <FaAngleDown className="chev" />}
                  </NavLink>

                  {/* Submenu */}
                  {hasSub && (
                    <ul className="sub">
                      {item.children!.map((child) => (
                        <li key={child.to}>
                          <Link to={child.to} onClick={handleLinkClick}>
                            {child.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              );
            })}
          </ul>

          {/* Search Toggle Button */}
          <button
            className="nav__search"
            aria-label="Mở tìm kiếm"
            onClick={() => setSearchBarOpen(!searchBarOpen)}
          >
            <FaMagnifyingGlass />
          </button>
        </div>

        {/* Expandable Search Input Bar */}
        {searchBarOpen && (
          <form className="searchbar container" onSubmit={handleSearchSubmit}>
            <input
              autoFocus
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Nhập từ khóa tìm kiếm bài viết..."
            />
            <button className="btn" type="submit">
              Tìm
            </button>
          </form>
        )}
      </nav>

      {/* Accessibility screen-reader call shortcut */}
      <a className="sr-only" href={tel(site.hotline)}>
        Gọi hotline {site.hotline}
      </a>
    </header>
  );
}
