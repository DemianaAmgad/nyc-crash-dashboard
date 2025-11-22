import '../styles/globals.css';
import Head from 'next/head';
import Navigation from '../components/Navigation';

function MyApp({ Component, pageProps }) {
  return (
    <>
      <Head>
        <title>NYC Crash Data Visualization Dashboard</title>
        <meta name="description" content="Interactive dashboard for exploring NYC crash data" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <Navigation />
      <Component {...pageProps} />
    </>
  );
}

export default MyApp;

