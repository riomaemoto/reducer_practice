type Props = {
  message: string;
};

export default function StaticSample({ message }: Props) {
  return <div>静的ページ: {message}</div>;
}

export async function getStaticProps() {
  // ここでAPIやDBからデータ取得もOK
  return {
    props: {
      message: "これはgetStaticPropsで生成されたページです！",
    },
  };
}