import Image from "next/image";
import Link from 'next/link';
export default function Home() {
  return (
    <div>
      <h1>Главная страница</h1>
      <nav>
        <a href="/about">О нас</a>| 
        <a href="/test">Это первая тестовая страница</a>
        <a href="/test/test2">Это вторая тестовая страница</a>
        <a href="/profile">Это профиль</a>
        <a href="settings">Это настройки</a>
      </nav>
      <nav>
        <Link href="/about">О нас</Link>| 
        <Link href="/test">Это первая тестовая страница</Link>
        <Link href="/test/test2">Это вторая тестовая страница</Link>
        <Link href="/profile">Это профиль</Link>
        <Link href="settings">Это настройки</Link>
      </nav>
    </div>
  );
}
