import { Disclosure, DisclosureButton, DisclosurePanel, Menu, MenuButton, MenuItems, MenuItem } from '@headlessui/react';
import { Bars3Icon, XMarkIcon, ChevronDownIcon, UserIcon, ArrowRightOnRectangleIcon } from '@heroicons/react/24/outline';
import { Link, useNavigate } from 'react-router-dom';
import React, { useState, useEffect } from 'react';

type NavigationItem = {
  name: string;
  href: string;
  current: boolean;
};

const navigation: NavigationItem[] = [
  { name: 'Home', href: '/', current: true },
  { name: 'Wrestlers', href: '/wrestlers', current: false },
  { name: 'Events', href: '/events', current: false },
  { name: 'News', href: '/news', current: false },
  { name: 'About', href: '/about', current: false },
];

function classNames(...classes: (string | undefined | null | false)[]) {
  return classes.filter(Boolean).join(' ');
}

const Navbar: React.FC = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState<any>(null);

  // Check for logged-in user on component mount and localStorage changes
  useEffect(() => {
    const checkUserStatus = () => {
      const storedUser = localStorage.getItem('user');
      if (storedUser) {
        try {
          setUser(JSON.parse(storedUser));
        } catch (error) {
          console.error('Error parsing user data:', error);
          localStorage.removeItem('user');
        }
      } else {
        setUser(null);
      }
    };

    checkUserStatus();

    // Listen for storage changes (when user logs in/out in another tab)
    window.addEventListener('storage', checkUserStatus);
    
    return () => {
      window.removeEventListener('storage', checkUserStatus);
    };
  }, []);

  const handleSignOut = () => {
    // Clear user data from localStorage
    localStorage.removeItem('user');
    setUser(null);
    // Redirect to home page
    navigate('/');
  };

  return (
    <Disclosure as="nav" className="relative bg-gray-800">
      <div className="mx-auto max-w-7xl px-2 sm:px-6 lg:px-8">
        <div className="relative flex h-16 items-center justify-between">
          {/* Mobile menu button */}
          <div className="absolute inset-y-0 left-0 flex items-center sm:hidden">
            <DisclosureButton className="group relative inline-flex items-center justify-center rounded-md p-2 text-gray-400 hover:bg-white/5 hover:text-white focus:outline-2 focus:-outline-offset-1 focus:outline-indigo-500">
              <span className="absolute -inset-0.5" />
              <span className="sr-only">Open main menu</span>
              <Bars3Icon aria-hidden="true" className="block size-6 group-data-open:hidden" />
              <XMarkIcon aria-hidden="true" className="hidden size-6 group-data-open:block" />
            </DisclosureButton>
          </div>

          {/* Logo and navigation */}
          <div className="flex flex-1 items-center justify-center sm:items-stretch sm:justify-start">
            <div className="flex shrink-0 items-center">
              <img
                alt="Your Company"
                src="/wwe-logo.png"
                className="h-8 w-auto"
              />
            </div>
            <div className="hidden sm:ml-6 sm:block">
              <div className="flex space-x-4">
                {navigation.map((item) => (
                  <Link
                    key={item.name}
                    to={item.href}
                    aria-current={item.current ? 'page' : undefined}
                    className={classNames(
                      item.current ? 'bg-gray-900 text-white shadow-lg' : 'text-gray-300 hover:bg-white/10 hover:text-white hover:scale-105',
                      'rounded-md px-3 py-2 text-sm font-medium transition-all duration-200 ease-in-out transform hover:shadow-md'
                    )}
                  >
                    {item.name}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Right section */}
          <div className="absolute inset-y-0 right-0 flex items-center pr-2 sm:static sm:inset-auto sm:ml-6 sm:pr-0">
            {user ? (
              /* User is logged in - Show user menu */
              <Menu as="div" className="relative ml-3">
                <div>
                  <MenuButton className="relative flex items-center rounded-md bg-gray-700 px-3 py-2 text-sm font-medium text-white hover:bg-gray-600 hover:scale-105 transition-all duration-200 ease-in-out transform hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-gray-800">
                    <UserIcon className="h-5 w-5 mr-2" />
                    <span className="hidden sm:block">
                      {user.firstName} {user.lastName}
                    </span>
                    <span className="sm:hidden">
                      {user.firstName}
                    </span>
                    <ChevronDownIcon className="h-4 w-4 ml-2" />
                  </MenuButton>
                </div>
                <MenuItems className="absolute right-0 z-10 mt-2 w-48 origin-top-right rounded-md bg-white py-1 shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none">
                  <MenuItem>
                    <a
                      href="#"
                      className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 transition-colors duration-200"
                    >
                      <UserIcon className="h-4 w-4 mr-3" />
                      Profile
                    </a>
                  </MenuItem>
                  <MenuItem>
                    <button
                      onClick={handleSignOut}
                      className="flex w-full items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 transition-colors duration-200"
                    >
                      <ArrowRightOnRectangleIcon className="h-4 w-4 mr-3" />
                      Sign out
                    </button>
                  </MenuItem>
                </MenuItems>
              </Menu>
            ) : (
              /* User is not logged in - Show sign in/up buttons */
              <div className="flex space-x-3">
                <Link
                  to="/signin"
                  className="rounded-md px-3 py-2 text-sm font-medium text-gray-300 hover:bg-white/10 hover:text-white hover:scale-105 transition-all duration-200 ease-in-out transform hover:shadow-md"
                >
                  Sign In
                </Link>
                <Link
                  to="/signup"
                  className="rounded-md bg-indigo-600 px-3 py-2 text-sm font-medium text-white hover:bg-indigo-500 hover:scale-105 transition-all duration-200 ease-in-out transform hover:shadow-lg"
                >
                  Sign Up
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <DisclosurePanel className="sm:hidden">
        <div className="space-y-1 px-2 pt-2 pb-3">
          {navigation.map((item) => (
            <DisclosureButton
              key={item.name}
              as={Link}
              to={item.href}
              aria-current={item.current ? 'page' : undefined}
              className={classNames(
                item.current ? 'bg-gray-900 text-white shadow-lg' : 'text-gray-300 hover:bg-white/10 hover:text-white',
                'block rounded-md px-3 py-2 text-base font-medium transition-all duration-200 ease-in-out transform hover:scale-105 hover:shadow-md'
              )}
            >
              {item.name}
            </DisclosureButton>
          ))}
          
          {/* Mobile Authentication Section */}
          <div className="border-t border-gray-700 pt-4 pb-3">
            {user ? (
              /* User is logged in - Mobile user section */
              <div className="px-2">
                <div className="flex items-center px-3 py-2 text-base font-medium text-white bg-gray-700 rounded-md mb-3">
                  <UserIcon className="h-6 w-6 mr-3" />
                  <div>
                    <div className="text-sm font-medium">{user.firstName} {user.lastName}</div>
                    <div className="text-xs text-gray-300">{user.email}</div>
                  </div>
                </div>
                <DisclosureButton
                  as="button"
                  onClick={handleSignOut}
                  className="flex w-full items-center rounded-md px-3 py-2 text-base font-medium text-gray-300 hover:bg-white/10 hover:text-white transition-all duration-200 ease-in-out transform hover:scale-105 hover:shadow-md"
                >
                  <ArrowRightOnRectangleIcon className="h-5 w-5 mr-3" />
                  Sign out
                </DisclosureButton>
              </div>
            ) : (
              /* User is not logged in - Mobile sign in/up buttons */
              <div className="px-2 space-y-2">
                <DisclosureButton
                  as={Link}
                  to="/signin"
                  className="block rounded-md px-3 py-2 text-base font-medium text-gray-300 hover:bg-white/10 hover:text-white transition-all duration-200 ease-in-out transform hover:scale-105 hover:shadow-md"
                >
                  Sign In
                </DisclosureButton>
                <DisclosureButton
                  as={Link}
                  to="/signup"
                  className="block rounded-md bg-indigo-600 px-3 py-2 text-base font-medium text-white hover:bg-indigo-500 transition-all duration-200 ease-in-out transform hover:scale-105 hover:shadow-lg"
                >
                  Sign Up
                </DisclosureButton>
              </div>
            )}
          </div>
        </div>
      </DisclosurePanel>
    </Disclosure>
  );
};

export default Navbar;
