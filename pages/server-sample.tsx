type Props = {
  time: string;
};

export const revalidate = 3;

export default function ServerSample({ time }: Props) {
  return <div>サーバーサイドページ: {time}</div>;
}

export async function getServerSideProps() {
  return {
    props: {
      time: new Date().toLocaleString(),
    },
  };
}
