import styles from './Footer.module.css';

export const Footer = () => {

    return (
        <footer className={styles.footer}>
            <h3>Made by Vikrant</h3>
            <span className={styles.footer_social_link}>
                <a href="https://github.com/Vikrant728" className="nostyle">
                    <i className="fab fa-github"></i>
                </a></span>
            <span className={styles.footer_social_link}>
                <a href="https://www.linkedin.com/in/vikrant-kumar-592b81189/" className="nostyle">
                    <i className="fab fa-linkedin-in"></i>
                </a>
            </span>
           
        </footer>
    )
}