GPT確認用パッケージです。

確認してほしい主な内容:
- 未入力時にスコアが表示されず、「未診断」「未判定」になるか
- 決算書入力で空欄と0が区別されるか
- 債務償還年数が ordinaryProfit + depreciation で計算されているか
- 業界平均比較が小分類、中分類、大分類の順でフォールバックするか
- アンケートが3問ずつ表示されるか
- トップメニューからマスタ管理が目立たない導線になっているか
- PDFダウンロードがメインボタンになっているか
- localhost:3000 で起動できるか

起動URL:
http://localhost:3000/

起動用ファイル:
outputs/start-localhost-3000.cmd

ビルド確認:
npm run build は通過済みです。

補足:
node_modules と .next は容量が大きいため、このZipには含めていません。
依存関係は package.json と pnpm-lock.yaml で確認できます。
