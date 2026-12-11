import './Header.css';
import TopBar from './TopBar';
import MainNav from './MainNav';
import CategoriesNav from './CategoriesNav';

function Header() {
  return (
    <header>
      <TopBar />
      <MainNav />
      <CategoriesNav />
    </header>
  );
}

export default Header;