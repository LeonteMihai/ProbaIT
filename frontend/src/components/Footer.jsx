import Styles from './Footer.module.css';

const LINKS = [
    { href: 'https://www.instagram.com/lsacbucuresti/', title: 'Instagram', icon: Styles.instagram },
    { href: 'https://www.facebook.com/LsacBucuresti/', title: 'Facebook', icon: Styles.facebook },
    { href: 'https://www.youtube.com/@LSACBucuresti', title: 'YouTube', icon: Styles.youtube },
    { href: 'https://www.twitch.tv/lsac_bucuresti', title: 'Twitch', icon: Styles.twitch }
];

function Footer() {
    return (
        <footer className={Styles.footer}>
            {LINKS.map((link) => (
                <a key={link.title} href={link.href} title={link.title} target="_blank" rel="noreferrer">
                    <i className={`svg_mask ${Styles.icon} ${link.icon}`}></i>
                </a>
            ))}
        </footer>
    );
}

export default Footer;
