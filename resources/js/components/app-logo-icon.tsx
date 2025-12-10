import { ImgHTMLAttributes } from 'react';

export default function AppLogoIcon(props: ImgHTMLAttributes<HTMLImageElement>) {
    return (
        <img src="/assets/images/sci-logo.png" alt="Logo" {...props} />
    );
}
