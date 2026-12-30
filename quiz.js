window.quiz = {
  "id": "sc",
  "title": "情報処理安全確保支援士試験（SC）",
  "color": "#5b66d8",
  "questions": [
    {
      "id": "sc-2025a-01",
      "subject": "暗号・PKI",
      "question": "デジタル庁，総務省及び経済産業省が策定した “電子政府における調達のために参照すべき暗号のリスト（CRYPTREC 暗号リスト）” に関する記述のうち，適切なものはどれか。",
      "choices": [
        "CRYPTREC 暗号リストには運用監視暗号リストがあり，それは運用監視システムにおける利用実績が十分であると判断され，電子政府において利用を推奨する暗号技術のリストである。",
        "CRYPTREC 暗号リストには証明書失効リストがあり，それは政府共用認証局が公開している，危殆化した暗号技術のリストである。",
        "CRYPTREC 暗号リストには推奨候補暗号リストがあり，それは安全性及び実装性能が確認され，今後，電子政府推奨暗号リストに掲載される可能性がある暗号技術のリストである。",
        "CRYPTREC 暗号リストには電子政府推奨暗号リストがあり，それは互換性維持目的に限った継続利用を推奨する暗号技術のリストである。"
      ],
      "answer": "CRYPTREC 暗号リストには推奨候補暗号リストがあり，それは安全性及び実装性能が確認され，今後，電子政府推奨暗号リストに掲載される可能性がある暗号技術のリストである。",
      "explanation": "推奨候補暗号リストは，将来の電子政府推奨暗号リストへの掲載候補。互換性維持目的の継続利用を容認する位置づけは運用監視暗号リストであり、電子政府推奨暗号リストではない。\n出典：IPA 令和7年度 情報処理安全確保支援士試験 秋期 午前Ⅱ 問1。PDFの改行・選択肢記号等を表示用に調整。 https://www.ipa.go.jp/shiken/mondai-kaiotu/nl10bi0000009lh8-att/2025r07a_sc_am2_qs.pdf",
      "source": "出典：IPA 令和7年度 情報処理安全確保支援士試験 秋期 午前Ⅱ 問1。PDFの改行・選択肢記号等を表示用に調整。 https://www.ipa.go.jp/shiken/mondai-kaiotu/nl10bi0000009lh8-att/2025r07a_sc_am2_qs.pdf",
      "sourceUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/nl10bi0000009lh8-att/2025r07a_sc_am2_qs.pdf",
      "answerSourceUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/nl10bi0000009lh8-att/2025r07a_sc_am2_ans.pdf",
      "kind": "ipa-public-past"
    },
    {
      "id": "sc-2025a-02",
      "subject": "認証・攻撃対策",
      "question": "Pass the Hash 攻撃はどれか。",
      "choices": [
        "パスワードのハッシュ値から導出された平文パスワードを使ってログインする。",
        "パスワードのハッシュ値だけでログインできる仕組みを悪用してログインする。",
        "パスワードを固定し，利用者 ID の文字列のハッシュ化を繰り返しながら様々な利用者 ID を試してログインする。",
        "ハッシュ化されずに保存されている平文パスワードを使ってログインする。"
      ],
      "answer": "パスワードのハッシュ値だけでログインできる仕組みを悪用してログインする。",
      "explanation": "平文パスワードを得ることなく、パスワードのハッシュが認証に再利用できる仕組みを悪用する攻撃である。\n出典：IPA 令和7年度 情報処理安全確保支援士試験 秋期 午前Ⅱ 問2。PDFの改行・選択肢記号等を表示用に調整。 https://www.ipa.go.jp/shiken/mondai-kaiotu/nl10bi0000009lh8-att/2025r07a_sc_am2_qs.pdf",
      "source": "出典：IPA 令和7年度 情報処理安全確保支援士試験 秋期 午前Ⅱ 問2。PDFの改行・選択肢記号等を表示用に調整。 https://www.ipa.go.jp/shiken/mondai-kaiotu/nl10bi0000009lh8-att/2025r07a_sc_am2_qs.pdf",
      "sourceUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/nl10bi0000009lh8-att/2025r07a_sc_am2_qs.pdf",
      "answerSourceUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/nl10bi0000009lh8-att/2025r07a_sc_am2_ans.pdf",
      "kind": "ipa-public-past"
    },
    {
      "id": "sc-2025a-03",
      "subject": "暗号・PKI",
      "question": "PQC（Post-Quantum Cryptography）はどれか。",
      "choices": [
        "量子コンピュータを使うことによって，従来のコンピュータを使うときと比べて暗号化の処理速度を飛躍的に向上させることができる暗号技術",
        "量子コンピュータを使うことによっても従来のコンピュータを使うことによっても，暗号化の処理に掛かる処理時間を一定にできる暗号技術",
        "量子コンピュータを使った攻撃では，従来のコンピュータを使った攻撃と比べて解読時間が大幅に短くなる可能性のある暗号技術",
        "量子コンピュータを使った攻撃に対しても従来のコンピュータを使って安全性を確保できる暗号技術"
      ],
      "answer": "量子コンピュータを使った攻撃に対しても従来のコンピュータを使って安全性を確保できる暗号技術",
      "explanation": "耐量子計算機暗号は量子計算機による攻撃に耐えることを目指す暗号で、通常の計算機でも実装する。\n出典：IPA 令和7年度 情報処理安全確保支援士試験 秋期 午前Ⅱ 問3。PDFの改行・選択肢記号等を表示用に調整。 https://www.ipa.go.jp/shiken/mondai-kaiotu/nl10bi0000009lh8-att/2025r07a_sc_am2_qs.pdf",
      "source": "出典：IPA 令和7年度 情報処理安全確保支援士試験 秋期 午前Ⅱ 問3。PDFの改行・選択肢記号等を表示用に調整。 https://www.ipa.go.jp/shiken/mondai-kaiotu/nl10bi0000009lh8-att/2025r07a_sc_am2_qs.pdf",
      "sourceUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/nl10bi0000009lh8-att/2025r07a_sc_am2_qs.pdf",
      "answerSourceUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/nl10bi0000009lh8-att/2025r07a_sc_am2_ans.pdf",
      "kind": "ipa-public-past"
    },
    {
      "id": "sc-2025a-04",
      "subject": "暗号・PKI",
      "question": "PKI（公開鍵基盤）を構成する RA（Registration Authority）の役割はどれか。",
      "choices": [
        "デジタル証明書にデジタル署名を付与する。",
        "デジタル証明書に紐付けられた属性証明書を発行する。",
        "デジタル証明書の失効リストを管理し，デジタル証明書の有効性を確認する。",
        "本人確認を行い，デジタル証明書の発行申請の承認又は却下を行う。"
      ],
      "answer": "本人確認を行い，デジタル証明書の発行申請の承認又は却下を行う。",
      "explanation": "RAは登録局で、申請者の本人確認や申請の承認等を担う。証明書への署名・発行は認証局が担う。\n出典：IPA 令和7年度 情報処理安全確保支援士試験 秋期 午前Ⅱ 問4。PDFの改行・選択肢記号等を表示用に調整。 https://www.ipa.go.jp/shiken/mondai-kaiotu/nl10bi0000009lh8-att/2025r07a_sc_am2_qs.pdf",
      "source": "出典：IPA 令和7年度 情報処理安全確保支援士試験 秋期 午前Ⅱ 問4。PDFの改行・選択肢記号等を表示用に調整。 https://www.ipa.go.jp/shiken/mondai-kaiotu/nl10bi0000009lh8-att/2025r07a_sc_am2_qs.pdf",
      "sourceUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/nl10bi0000009lh8-att/2025r07a_sc_am2_qs.pdf",
      "answerSourceUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/nl10bi0000009lh8-att/2025r07a_sc_am2_ans.pdf",
      "kind": "ipa-public-past"
    },
    {
      "id": "sc-2025a-05",
      "subject": "AIセキュリティ",
      "question": "AI に対するモデルインバージョン攻撃に該当するものはどれか。",
      "choices": [
        "AI モデルに対して入力データを調整しながら出力結果の取得を繰り返し行って解析し，学習に用いた元のデータを推測する。",
        "AI モデルに対して複数のデータを入力して得られた出力結果を観察することによって，当該 AI モデルを模倣し，同等の性能をもつ AI モデルを得る。",
        "学習時のデータセットに悪意あるデータを混入し，誤った学習をさせる。",
        "何らかの方法で AI の実行ファイルを入手し，逆アセンブルや逆コンパイルによって AI のソースコードを得る。"
      ],
      "answer": "AI モデルに対して入力データを調整しながら出力結果の取得を繰り返し行って解析し，学習に用いた元のデータを推測する。",
      "explanation": "モデルインバージョンは学習データの情報を推測する攻撃。イはモデル抽出、ウはデータポイズニングにあたる。\n出典：IPA 令和7年度 情報処理安全確保支援士試験 秋期 午前Ⅱ 問5。PDFの改行・選択肢記号等を表示用に調整。 https://www.ipa.go.jp/shiken/mondai-kaiotu/nl10bi0000009lh8-att/2025r07a_sc_am2_qs.pdf",
      "source": "出典：IPA 令和7年度 情報処理安全確保支援士試験 秋期 午前Ⅱ 問5。PDFの改行・選択肢記号等を表示用に調整。 https://www.ipa.go.jp/shiken/mondai-kaiotu/nl10bi0000009lh8-att/2025r07a_sc_am2_qs.pdf",
      "sourceUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/nl10bi0000009lh8-att/2025r07a_sc_am2_qs.pdf",
      "answerSourceUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/nl10bi0000009lh8-att/2025r07a_sc_am2_ans.pdf",
      "kind": "ipa-public-past"
    },
    {
      "id": "sc-2025a-06",
      "subject": "暗号・PKI",
      "question": "XML デジタル署名の特徴はどれか。",
      "choices": [
        "XML デジタル署名の構文には，CMS（Cryptographic Message Syntax）が用いられる。",
        "XML 文書中のエレメントに対するデタッチ署名（Detached Signature）を作成し，同じ XML 文書に含めることができる。",
        "エンベローピング署名（Enveloping Signature）では，一つの署名対象に複数の署名を付与する。",
        "署名対象と署名アルゴリズムは ASN.1 によって記述する。"
      ],
      "answer": "XML 文書中のエレメントに対するデタッチ署名（Detached Signature）を作成し，同じ XML 文書に含めることができる。",
      "explanation": "デタッチ署名では署名対象と署名が別の要素として存在できる。署名対象の要素を同一XML文書に置くこともできる。\n出典：IPA 令和7年度 情報処理安全確保支援士試験 秋期 午前Ⅱ 問6。PDFの改行・選択肢記号等を表示用に調整。 https://www.ipa.go.jp/shiken/mondai-kaiotu/nl10bi0000009lh8-att/2025r07a_sc_am2_qs.pdf",
      "source": "出典：IPA 令和7年度 情報処理安全確保支援士試験 秋期 午前Ⅱ 問6。PDFの改行・選択肢記号等を表示用に調整。 https://www.ipa.go.jp/shiken/mondai-kaiotu/nl10bi0000009lh8-att/2025r07a_sc_am2_qs.pdf",
      "sourceUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/nl10bi0000009lh8-att/2025r07a_sc_am2_qs.pdf",
      "answerSourceUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/nl10bi0000009lh8-att/2025r07a_sc_am2_ans.pdf",
      "kind": "ipa-public-past"
    },
    {
      "id": "sc-2025a-07",
      "subject": "ネットワーク監視",
      "question": "送信元 IP アドレスが A，送信元ポート番号が 80/tcp，宛先 IP アドレスがホストに割り振られていない未使用の IP アドレスである SYN/ACK パケットを大量に観測した場合，推定できる攻撃はどれか。",
      "choices": [
        "IP アドレス A を攻撃先とするサービス妨害攻撃",
        "IP アドレス A を攻撃先とするパスワードリスト攻撃",
        "IP アドレス A を攻撃元とするサービス妨害攻撃",
        "IP アドレス A を攻撃元とするパスワードリスト攻撃"
      ],
      "answer": "IP アドレス A を攻撃先とするサービス妨害攻撃",
      "explanation": "この観測ではAから未使用アドレスへの応答が多数ある。送信元を偽装したSYNへの応答が観測されるバックスキャッタ と整合し、Aがサービス妨害攻撃の被害側と推定できる。\n出典：IPA 令和7年度 情報処理安全確保支援士試験 秋期 午前Ⅱ 問7。PDFの改行・選択肢記号等を表示用に調整。 https://www.ipa.go.jp/shiken/mondai-kaiotu/nl10bi0000009lh8-att/2025r07a_sc_am2_qs.pdf",
      "source": "出典：IPA 令和7年度 情報処理安全確保支援士試験 秋期 午前Ⅱ 問7。PDFの改行・選択肢記号等を表示用に調整。 https://www.ipa.go.jp/shiken/mondai-kaiotu/nl10bi0000009lh8-att/2025r07a_sc_am2_qs.pdf",
      "sourceUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/nl10bi0000009lh8-att/2025r07a_sc_am2_qs.pdf",
      "answerSourceUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/nl10bi0000009lh8-att/2025r07a_sc_am2_ans.pdf",
      "kind": "ipa-public-past"
    },
    {
      "id": "sc-2025a-08",
      "subject": "ネットワークセキュリティ",
      "question": "ドメインフロンティングを悪用した攻撃の例として，適切なものはどれか。",
      "choices": [
        "マルウェアが，CDN の機能を悪用し，実際の通信先を隠蔽して攻撃者のサーバに接続する。",
        "マルウェアが，DNS キャッシュサーバに偽の DNS 情報を蓄積させる。",
        "マルウェアが，送信元 IP アドレスを攻撃対象に偽装した DNS リクエストを多数の DNS キャッシュサーバに送信し，攻撃対象のサーバをダウンさせる。",
        "マルウェアが，ドメイン情報を管理しているサイトに不正にアクセスし，ドメイン情報を書き換える。"
      ],
      "answer": "マルウェアが，CDN の機能を悪用し，実際の通信先を隠蔽して攻撃者のサーバに接続する。",
      "explanation": "ドメインフロンティングの悪用は、外部から見えるドメインと実際の通信先との違いにより通信先を隠すもの。\n出典：IPA 令和7年度 情報処理安全確保支援士試験 秋期 午前Ⅱ 問8。PDFの改行・選択肢記号等を表示用に調整。 https://www.ipa.go.jp/shiken/mondai-kaiotu/nl10bi0000009lh8-att/2025r07a_sc_am2_qs.pdf",
      "source": "出典：IPA 令和7年度 情報処理安全確保支援士試験 秋期 午前Ⅱ 問8。PDFの改行・選択肢記号等を表示用に調整。 https://www.ipa.go.jp/shiken/mondai-kaiotu/nl10bi0000009lh8-att/2025r07a_sc_am2_qs.pdf",
      "sourceUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/nl10bi0000009lh8-att/2025r07a_sc_am2_qs.pdf",
      "answerSourceUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/nl10bi0000009lh8-att/2025r07a_sc_am2_ans.pdf",
      "kind": "ipa-public-past"
    },
    {
      "id": "sc-2025a-09",
      "subject": "暗号・PKI",
      "question": "情報理論的安全性に基づく暗号技術はどれか。",
      "choices": [
        "DH 鍵共有",
        "RSA 暗号",
        "楕円曲線暗号",
        "ワンタイムパッド"
      ],
      "answer": "ワンタイムパッド",
      "explanation": "完全にランダムで平文と同じ長さの秘密鍵を一度だけ使用する等の要件下では、ワンタイムパッドは情報理論的安全性を有する。\n出典：IPA 令和7年度 情報処理安全確保支援士試験 秋期 午前Ⅱ 問9。PDFの改行・選択肢記号等を表示用に調整。 https://www.ipa.go.jp/shiken/mondai-kaiotu/nl10bi0000009lh8-att/2025r07a_sc_am2_qs.pdf",
      "source": "出典：IPA 令和7年度 情報処理安全確保支援士試験 秋期 午前Ⅱ 問9。PDFの改行・選択肢記号等を表示用に調整。 https://www.ipa.go.jp/shiken/mondai-kaiotu/nl10bi0000009lh8-att/2025r07a_sc_am2_qs.pdf",
      "sourceUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/nl10bi0000009lh8-att/2025r07a_sc_am2_qs.pdf",
      "answerSourceUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/nl10bi0000009lh8-att/2025r07a_sc_am2_ans.pdf",
      "kind": "ipa-public-past"
    },
    {
      "id": "sc-2025a-10",
      "subject": "認証",
      "question": "認証デバイスに関する記述のうち，適切なものはどれか。",
      "choices": [
        "USB メモリにデジタル証明書を組み込み，認証デバイスとする場合は，その USB メモリを接続する PC の MAC アドレスをデジタル証明書に組み込む必要がある。",
        "成人の虹彩を用いる虹彩認証では，認証デバイスで用いる虹彩パターンの更新がほとんど不要である。",
        "静電容量方式の指紋認証デバイスは，LED 照明を設置した室内では正常に認証できない可能性が高い。",
        "認証に利用する接触型 IC カードは，カード内のコイルの誘導起電力を利用している。"
      ],
      "answer": "成人の虹彩を用いる虹彩認証では，認証デバイスで用いる虹彩パターンの更新がほとんど不要である。",
      "explanation": "成人の虹彩パターンは通常安定しているため、頻繁な更新は必要とされにくい。\n出典：IPA 令和7年度 情報処理安全確保支援士試験 秋期 午前Ⅱ 問10。PDFの改行・選択肢記号等を表示用に調整。 https://www.ipa.go.jp/shiken/mondai-kaiotu/nl10bi0000009lh8-att/2025r07a_sc_am2_qs.pdf",
      "source": "出典：IPA 令和7年度 情報処理安全確保支援士試験 秋期 午前Ⅱ 問10。PDFの改行・選択肢記号等を表示用に調整。 https://www.ipa.go.jp/shiken/mondai-kaiotu/nl10bi0000009lh8-att/2025r07a_sc_am2_qs.pdf",
      "sourceUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/nl10bi0000009lh8-att/2025r07a_sc_am2_qs.pdf",
      "answerSourceUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/nl10bi0000009lh8-att/2025r07a_sc_am2_ans.pdf",
      "kind": "ipa-public-past"
    },
    {
      "id": "sc-2025a-11",
      "subject": "本人確認・認証",
      "question": "NIST SP 800-63-3 で定義されている Identity Proofing に該当するものはどれか。",
      "choices": [
        "システムに利用者を登録する際に，利用者本人と写真付き身分証とを照合し，確認する。",
        "システムに利用者を登録する際に，利用者本人の希望する利用者 ID が既に別の利用者に利用されていないかどうかを確認する。",
        "利用者がシステムにログインした際に，システムから利用者に電子メールを送信し，ログインしたことを利用者本人に確認させる。",
        "利用者がシステムにログインする際に，利用者の入力した利用者 ID 及びパスワードとシステムに登録されている情報とを照合し，利用者本人かどうかを確認する。"
      ],
      "answer": "システムに利用者を登録する際に，利用者本人と写真付き身分証とを照合し，確認する。",
      "explanation": "問題で指定されたNIST文書におけるIdentity Proofingは登録時などの身元確認。登録済み認証情報の検証であるログイン認証とは異なる。\n出典：IPA 令和7年度 情報処理安全確保支援士試験 秋期 午前Ⅱ 問11。PDFの改行・選択肢記号等を表示用に調整。 https://www.ipa.go.jp/shiken/mondai-kaiotu/nl10bi0000009lh8-att/2025r07a_sc_am2_qs.pdf",
      "source": "出典：IPA 令和7年度 情報処理安全確保支援士試験 秋期 午前Ⅱ 問11。PDFの改行・選択肢記号等を表示用に調整。 https://www.ipa.go.jp/shiken/mondai-kaiotu/nl10bi0000009lh8-att/2025r07a_sc_am2_qs.pdf",
      "sourceUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/nl10bi0000009lh8-att/2025r07a_sc_am2_qs.pdf",
      "answerSourceUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/nl10bi0000009lh8-att/2025r07a_sc_am2_ans.pdf",
      "kind": "ipa-public-past"
    },
    {
      "id": "sc-2025a-12",
      "subject": "セキュリティ機関",
      "question": "MITRE の役割に該当するものはどれか。",
      "choices": [
        "CVE の事務局であり，サイバー攻撃のプロセスを記述したナレッジベースの公開をする。",
        "サイバーセキュリティフレームワーク，コンピュータセキュリティ関連のガイドライン及び技術仕様などを発行する。",
        "高いレベルのサイバーセキュリティを EU 加盟諸国が達成するための支援をする。",
        "日本国内で発生した情報セキュリティインシデントの受付，対応支援を技術的な立場から行う。"
      ],
      "answer": "CVE の事務局であり，サイバー攻撃のプロセスを記述したナレッジベースの公開をする。",
      "explanation": "出題時点のMITREの役割にはCVEプログラム関連業務やATT&CKの公開が含まれる。\n出典：IPA 令和7年度 情報処理安全確保支援士試験 秋期 午前Ⅱ 問12。PDFの改行・選択肢記号等を表示用に調整。 https://www.ipa.go.jp/shiken/mondai-kaiotu/nl10bi0000009lh8-att/2025r07a_sc_am2_qs.pdf",
      "source": "出典：IPA 令和7年度 情報処理安全確保支援士試験 秋期 午前Ⅱ 問12。PDFの改行・選択肢記号等を表示用に調整。 https://www.ipa.go.jp/shiken/mondai-kaiotu/nl10bi0000009lh8-att/2025r07a_sc_am2_qs.pdf",
      "sourceUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/nl10bi0000009lh8-att/2025r07a_sc_am2_qs.pdf",
      "answerSourceUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/nl10bi0000009lh8-att/2025r07a_sc_am2_ans.pdf",
      "kind": "ipa-public-past"
    },
    {
      "id": "sc-2025a-13",
      "subject": "インシデント対応",
      "question": "ある企業で，社内機能として CSIRT，PSIRT，SOC，WHOIS データベースの技術連絡担当組織があるとき，自社製品の脆弱性に起因するリスクに対応するべき社内機能はどれか。",
      "choices": [
        "CSIRT",
        "PSIRT",
        "SOC",
        "WHOIS データベースの技術連絡担当組織"
      ],
      "answer": "PSIRT",
      "explanation": "PSIRTは製品のセキュリティ事故や脆弱性への対応を担当する。CSIRTは組織内のインシデント対応、SOCは継続監視などを担う。\n出典：IPA 令和7年度 情報処理安全確保支援士試験 秋期 午前Ⅱ 問13。PDFの改行・選択肢記号等を表示用に調整。 https://www.ipa.go.jp/shiken/mondai-kaiotu/nl10bi0000009lh8-att/2025r07a_sc_am2_qs.pdf",
      "source": "出典：IPA 令和7年度 情報処理安全確保支援士試験 秋期 午前Ⅱ 問13。PDFの改行・選択肢記号等を表示用に調整。 https://www.ipa.go.jp/shiken/mondai-kaiotu/nl10bi0000009lh8-att/2025r07a_sc_am2_qs.pdf",
      "sourceUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/nl10bi0000009lh8-att/2025r07a_sc_am2_qs.pdf",
      "answerSourceUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/nl10bi0000009lh8-att/2025r07a_sc_am2_ans.pdf",
      "kind": "ipa-public-past"
    },
    {
      "id": "sc-2025a-14",
      "subject": "セキュリティ監視",
      "question": "UEBA の機能はどれか。",
      "choices": [
        "指紋，静脈などの身体的特徴によって本人確認を行う。",
        "情報への論理的アクセスを制御する。",
        "データを USB メモリに格納する際に暗号化する。",
        "利用者や機器の異常な振る舞いを検知する。"
      ],
      "answer": "利用者や機器の異常な振る舞いを検知する。",
      "explanation": "UEBAはユーザーとエンティティ（端末等）の行動を分析し、通常と異なる行動を検出する。\n出典：IPA 令和7年度 情報処理安全確保支援士試験 秋期 午前Ⅱ 問14。PDFの改行・選択肢記号等を表示用に調整。 https://www.ipa.go.jp/shiken/mondai-kaiotu/nl10bi0000009lh8-att/2025r07a_sc_am2_qs.pdf",
      "source": "出典：IPA 令和7年度 情報処理安全確保支援士試験 秋期 午前Ⅱ 問14。PDFの改行・選択肢記号等を表示用に調整。 https://www.ipa.go.jp/shiken/mondai-kaiotu/nl10bi0000009lh8-att/2025r07a_sc_am2_qs.pdf",
      "sourceUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/nl10bi0000009lh8-att/2025r07a_sc_am2_qs.pdf",
      "answerSourceUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/nl10bi0000009lh8-att/2025r07a_sc_am2_ans.pdf",
      "kind": "ipa-public-past"
    },
    {
      "id": "sc-2025a-15",
      "subject": "クラウドセキュリティ",
      "question": "CSPM（Cloud Security Posture Management）の機能はどれか。",
      "choices": [
        "クラウドサービス上に構築したシステムのファイルを継続的に監視し，マルウェア感染を検知する。",
        "クラウドサービスの設定を継続的に監視し，不適切な設定を検知する。",
        "クラウドサービスへのアクセスを継続的に監視し，不正アクセスを遮断する。",
        "組織のファイルサーバのデータを継続的に監視し，重要データを暗号化してクラウドサービスのストレージにバックアップを格納する。"
      ],
      "answer": "クラウドサービスの設定を継続的に監視し，不適切な設定を検知する。",
      "explanation": "CSPMはクラウドの設定やセキュリティ態勢を継続的に点検し、設定不備やコンプライアンス違反を検知する。\n出典：IPA 令和7年度 情報処理安全確保支援士試験 秋期 午前Ⅱ 問15。PDFの改行・選択肢記号等を表示用に調整。 https://www.ipa.go.jp/shiken/mondai-kaiotu/nl10bi0000009lh8-att/2025r07a_sc_am2_qs.pdf",
      "source": "出典：IPA 令和7年度 情報処理安全確保支援士試験 秋期 午前Ⅱ 問15。PDFの改行・選択肢記号等を表示用に調整。 https://www.ipa.go.jp/shiken/mondai-kaiotu/nl10bi0000009lh8-att/2025r07a_sc_am2_qs.pdf",
      "sourceUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/nl10bi0000009lh8-att/2025r07a_sc_am2_qs.pdf",
      "answerSourceUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/nl10bi0000009lh8-att/2025r07a_sc_am2_ans.pdf",
      "kind": "ipa-public-past"
    },
    {
      "id": "sc-2025a-16",
      "subject": "Webセキュリティ",
      "question": "クロスサイトリクエストフォージェリ攻撃の対策として，効果がないものはどれか。",
      "choices": [
        "Web サイトでの決済などの重要な操作の都度，利用者のパスワードを入力させる。",
        "Web サイトへのログイン後，HTTP レスポンスボディに含めた秘密の値と，Web ブラウザから送付される値とを，Web サーバ側で照合する。",
        "Web ブラウザからのリクエスト中の Referer によって正しいリンク元からの遷移であることを確認する。",
        "Web ブラウザからのリクエストを Web サーバで受け付けた際に，リクエストに含まれる “<”，“>” などの特殊文字を，“&lt;”，“&gt;” などの文字列に置き換える。"
      ],
      "answer": "Web ブラウザからのリクエストを Web サーバで受け付けた際に，リクエストに含まれる “<”，“>” などの特殊文字を，“&lt;”，“&gt;” などの文字列に置き換える。",
      "explanation": "CSRF対策には予測困難なトークンの照合等がある。HTML特殊文字のエスケープはXSS等に向けた対策であり、CSRF単独対策ではない。\n出典：IPA 令和7年度 情報処理安全確保支援士試験 秋期 午前Ⅱ 問16。PDFの改行・選択肢記号等を表示用に調整。 https://www.ipa.go.jp/shiken/mondai-kaiotu/nl10bi0000009lh8-att/2025r07a_sc_am2_qs.pdf",
      "source": "出典：IPA 令和7年度 情報処理安全確保支援士試験 秋期 午前Ⅱ 問16。PDFの改行・選択肢記号等を表示用に調整。 https://www.ipa.go.jp/shiken/mondai-kaiotu/nl10bi0000009lh8-att/2025r07a_sc_am2_qs.pdf",
      "sourceUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/nl10bi0000009lh8-att/2025r07a_sc_am2_qs.pdf",
      "answerSourceUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/nl10bi0000009lh8-att/2025r07a_sc_am2_ans.pdf",
      "kind": "ipa-public-past"
    },
    {
      "id": "sc-2025a-17",
      "subject": "ネットワーク認証",
      "question": "無線 LAN で使用される規格 IEEE 802.1X が規定しているものはどれか。",
      "choices": [
        "アクセスポイントが EAP を使用して，クライアントを認証する枠組み",
        "アクセスポイントが認証局と連携し，パスワードをセッションごとに生成する仕組み",
        "無線 LAN に接続する機器のセキュリティ対策に関する WPS の仕様",
        "無線 LAN の信号レベルで衝突を検知する CSMA/CD 方式の仕様"
      ],
      "answer": "アクセスポイントが EAP を使用して，クライアントを認証する枠組み",
      "explanation": "IEEE 802.1Xはポートベースのネットワークアクセス制御の枠組み。無線LANではEAPによる端末・利用者認証に使われる。\n出典：IPA 令和7年度 情報処理安全確保支援士試験 秋期 午前Ⅱ 問17。PDFの改行・選択肢記号等を表示用に調整。 https://www.ipa.go.jp/shiken/mondai-kaiotu/nl10bi0000009lh8-att/2025r07a_sc_am2_qs.pdf",
      "source": "出典：IPA 令和7年度 情報処理安全確保支援士試験 秋期 午前Ⅱ 問17。PDFの改行・選択肢記号等を表示用に調整。 https://www.ipa.go.jp/shiken/mondai-kaiotu/nl10bi0000009lh8-att/2025r07a_sc_am2_qs.pdf",
      "sourceUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/nl10bi0000009lh8-att/2025r07a_sc_am2_qs.pdf",
      "answerSourceUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/nl10bi0000009lh8-att/2025r07a_sc_am2_ans.pdf",
      "kind": "ipa-public-past"
    },
    {
      "id": "sc-2025a-18",
      "subject": "Web技術",
      "question": "JavaScript などのスクリプト言語を使って，Web ブラウザに組み込まれているサーバとの非同期通信機能を利用する技術であり，地図の高速なスクロールや，キーボード入力に合わせた検索候補の逐次表示を実現するものはどれか。",
      "choices": [
        "Ajax",
        "CSS",
        "DOM",
        "SAX"
      ],
      "answer": "Ajax",
      "explanation": "Ajaxはページ全体を再読み込みせず、非同期通信で画面の一部を更新する手法。\n出典：IPA 令和7年度 情報処理安全確保支援士試験 秋期 午前Ⅱ 問18。PDFの改行・選択肢記号等を表示用に調整。 https://www.ipa.go.jp/shiken/mondai-kaiotu/nl10bi0000009lh8-att/2025r07a_sc_am2_qs.pdf",
      "source": "出典：IPA 令和7年度 情報処理安全確保支援士試験 秋期 午前Ⅱ 問18。PDFの改行・選択肢記号等を表示用に調整。 https://www.ipa.go.jp/shiken/mondai-kaiotu/nl10bi0000009lh8-att/2025r07a_sc_am2_qs.pdf",
      "sourceUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/nl10bi0000009lh8-att/2025r07a_sc_am2_qs.pdf",
      "answerSourceUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/nl10bi0000009lh8-att/2025r07a_sc_am2_ans.pdf",
      "kind": "ipa-public-past"
    },
    {
      "id": "sc-2025a-19",
      "subject": "ネットワーク",
      "question": "二つのルーティングプロトコル RIP-2 と OSPF とを比較したとき，OSPF だけに当てはまる特徴はどれか。",
      "choices": [
        "可変長サブネットマスクに対応している。",
        "リンク状態のデータベースを使用している。",
        "ルーティング情報の更新にマルチキャストを使用している。",
        "ルーティング情報の更新を 30 秒ごとに行う。"
      ],
      "answer": "リンク状態のデータベースを使用している。",
      "explanation": "OSPFはリンクステート型でリンク状態データベースを利用する。RIP-2は距離ベクトル型。\n出典：IPA 令和7年度 情報処理安全確保支援士試験 秋期 午前Ⅱ 問19。PDFの改行・選択肢記号等を表示用に調整。 https://www.ipa.go.jp/shiken/mondai-kaiotu/nl10bi0000009lh8-att/2025r07a_sc_am2_qs.pdf",
      "source": "出典：IPA 令和7年度 情報処理安全確保支援士試験 秋期 午前Ⅱ 問19。PDFの改行・選択肢記号等を表示用に調整。 https://www.ipa.go.jp/shiken/mondai-kaiotu/nl10bi0000009lh8-att/2025r07a_sc_am2_qs.pdf",
      "sourceUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/nl10bi0000009lh8-att/2025r07a_sc_am2_qs.pdf",
      "answerSourceUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/nl10bi0000009lh8-att/2025r07a_sc_am2_ans.pdf",
      "kind": "ipa-public-past"
    },
    {
      "id": "sc-2025a-20",
      "subject": "Web技術",
      "question": "HTTP のステータスコードに関する説明のうち，適切なものはどれか。",
      "choices": [
        "100 番台は，リクエストを受けたサーバ側でエラーが発生したことを意味する。",
        "200 番台は，リクエスト内容に不備があるので，エラーが発生したことを意味する。",
        "300 番台は，完了するためにリダイレクトなど更なる動作が必要なことを意味する。",
        "400 番台は，リクエストがサーバに正常に受信され，処理が完了したことを意味する。"
      ],
      "answer": "300 番台は，完了するためにリダイレクトなど更なる動作が必要なことを意味する。",
      "explanation": "1xxは情報、2xxは成功、3xxはリダイレクト、4xxはクライアントエラー、5xxはサーバエラー。\n出典：IPA 令和7年度 情報処理安全確保支援士試験 秋期 午前Ⅱ 問20。PDFの改行・選択肢記号等を表示用に調整。 https://www.ipa.go.jp/shiken/mondai-kaiotu/nl10bi0000009lh8-att/2025r07a_sc_am2_qs.pdf",
      "source": "出典：IPA 令和7年度 情報処理安全確保支援士試験 秋期 午前Ⅱ 問20。PDFの改行・選択肢記号等を表示用に調整。 https://www.ipa.go.jp/shiken/mondai-kaiotu/nl10bi0000009lh8-att/2025r07a_sc_am2_qs.pdf",
      "sourceUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/nl10bi0000009lh8-att/2025r07a_sc_am2_qs.pdf",
      "answerSourceUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/nl10bi0000009lh8-att/2025r07a_sc_am2_ans.pdf",
      "kind": "ipa-public-past"
    },
    {
      "id": "sc-2025a-21",
      "subject": "データベース",
      "question": "DBMS がトランザクションのコミット処理を完了するタイミングはどれか。",
      "choices": [
        "アプリケーションプログラムによるデータ更新命令完了時点",
        "チェックポイント処理完了時点",
        "ログバッファへのコミット情報書込み完了時点",
        "ログファイルへのコミット情報書込み完了時点"
      ],
      "answer": "ログファイルへのコミット情報書込み完了時点",
      "explanation": "通常の耐久性を保証するDBMSではコミット情報を永続ログへ書き込んで確定する。単に揮発性バッファに保持するだけでは障害時に失われる。\n出典：IPA 令和7年度 情報処理安全確保支援士試験 秋期 午前Ⅱ 問21。PDFの改行・選択肢記号等を表示用に調整。 https://www.ipa.go.jp/shiken/mondai-kaiotu/nl10bi0000009lh8-att/2025r07a_sc_am2_qs.pdf",
      "source": "出典：IPA 令和7年度 情報処理安全確保支援士試験 秋期 午前Ⅱ 問21。PDFの改行・選択肢記号等を表示用に調整。 https://www.ipa.go.jp/shiken/mondai-kaiotu/nl10bi0000009lh8-att/2025r07a_sc_am2_qs.pdf",
      "sourceUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/nl10bi0000009lh8-att/2025r07a_sc_am2_qs.pdf",
      "answerSourceUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/nl10bi0000009lh8-att/2025r07a_sc_am2_ans.pdf",
      "kind": "ipa-public-past"
    },
    {
      "id": "sc-2025a-23",
      "subject": "法令・契約",
      "question": "商用目的で開発するソフトウェアの開発請負契約書には，企業間で様々な事項を取り決めておく必要がある。この開発請負契約書に取決めがない場合に，ソフトウェアの著作権の帰属先に関する説明として，適切なものはどれか。ここで，ソフトウェアは注文者から委託された請負人が開発するものとする。",
      "choices": [
        "請負人，注文者のどちらにも帰属しない。",
        "請負人と注文者の両方に帰属する。",
        "請負人に帰属する。",
        "注文者に帰属する。"
      ],
      "answer": "請負人に帰属する。",
      "explanation": "設問の前提では、著作権の譲渡等の取決めがない場合、作成者側の請負人に著作権が帰属する。実際の契約では職務著作等も確認する。\n出典：IPA 令和7年度 情報処理安全確保支援士試験 秋期 午前Ⅱ 問23。PDFの改行・選択肢記号等を表示用に調整。 https://www.ipa.go.jp/shiken/mondai-kaiotu/nl10bi0000009lh8-att/2025r07a_sc_am2_qs.pdf",
      "source": "出典：IPA 令和7年度 情報処理安全確保支援士試験 秋期 午前Ⅱ 問23。PDFの改行・選択肢記号等を表示用に調整。 https://www.ipa.go.jp/shiken/mondai-kaiotu/nl10bi0000009lh8-att/2025r07a_sc_am2_qs.pdf",
      "sourceUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/nl10bi0000009lh8-att/2025r07a_sc_am2_qs.pdf",
      "answerSourceUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/nl10bi0000009lh8-att/2025r07a_sc_am2_ans.pdf",
      "kind": "ipa-public-past"
    },
    {
      "id": "sc-2025a-25",
      "subject": "監査",
      "question": "システム監査基準（令和 5 年）に基づくシステム監査において，リスク評価に基づいた監査計画の策定で考慮すべき事項として，適切なものはどれか。",
      "choices": [
        "監査対象の不備を見逃して監査の結論を誤る監査リスクを完全に回避する監査計画を策定する。",
        "システム監査におけるリスク・アプローチでは，各監査対象に対して均等に監査資源を配分する。",
        "システム監査に係るリスクのうち，監査対象に対するリスクは，統制リスクと残存リスクの二つに大別される。",
        "組織体内外の環境変化によってリスクが相当程度変化した場合には，監査計画の見直しを検討し，必要に応じて変更する。"
      ],
      "answer": "組織体内外の環境変化によってリスクが相当程度変化した場合には，監査計画の見直しを検討し，必要に応じて変更する。",
      "explanation": "リスクアプローチでは環境変化に応じて評価と監査計画を見直し、リスクに応じて資源を配分する。\n出典：IPA 令和7年度 情報処理安全確保支援士試験 秋期 午前Ⅱ 問25。PDFの改行・選択肢記号等を表示用に調整。 https://www.ipa.go.jp/shiken/mondai-kaiotu/nl10bi0000009lh8-att/2025r07a_sc_am2_qs.pdf",
      "source": "出典：IPA 令和7年度 情報処理安全確保支援士試験 秋期 午前Ⅱ 問25。PDFの改行・選択肢記号等を表示用に調整。 https://www.ipa.go.jp/shiken/mondai-kaiotu/nl10bi0000009lh8-att/2025r07a_sc_am2_qs.pdf",
      "sourceUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/nl10bi0000009lh8-att/2025r07a_sc_am2_qs.pdf",
      "answerSourceUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/nl10bi0000009lh8-att/2025r07a_sc_am2_ans.pdf",
      "kind": "ipa-public-past"
    },
    {
      "id": "sc-original-01",
      "subject": "セキュリティ設計・事例練習",
      "question": "社内APIで、認証済みの利用者がURL上の注文IDを変更すると他人の注文情報が表示される。サーバ側の再発防止策として最も適切なのは何か。",
      "choices": [
        "HTTPSを無効化する",
        "注文IDを画面から隠すだけ",
        "全注文のIDを毎日公開する",
        "サーバで各リクエストの認証主体に対する対象注文のアクセス権を検証する"
      ],
      "answer": "サーバで各リクエストの認証主体に対する対象注文のアクセス権を検証する",
      "explanation": "オブジェクト単位の認可が欠落している。クライアントから受け取ったIDの推測困難性や表示制御だけに依存せず、サーバで権限を検証する。",
      "source": "独自事例・出題範囲 https://www.ipa.go.jp/shiken/kubun/sc.html",
      "sourceUrl": "https://www.ipa.go.jp/shiken/kubun/sc.html",
      "kind": "original-practice",
      "topic": null
    },
    {
      "id": "sc-original-02",
      "subject": "インシデント対応・事例練習",
      "question": "社内端末でランサムウェア感染が疑われ、共有ストレージにも異常が発生し始めた。組織の手順で隔離が許可されているとき、初期対応として最も適切なのはどれか。",
      "choices": [
        "証跡を削除してから全端末を再接続する",
        "疑わしい端末のネットワーク接続を制限し、証跡を保全して対応チームへ連絡する",
        "直ちに全バックアップを上書きする",
        "障害の有無を確かめず本番ストレージを公開する"
      ],
      "answer": "疑わしい端末のネットワーク接続を制限し、証跡を保全して対応チームへ連絡する",
      "explanation": "拡散防止、証拠保全、組織的な対応へつなげることが重要。個々の手順は被害状況と組織の対応計画に従う。",
      "source": "独自事例・出題範囲 https://www.ipa.go.jp/shiken/kubun/sc.html",
      "sourceUrl": "https://www.ipa.go.jp/shiken/kubun/sc.html",
      "kind": "original-practice",
      "topic": null
    },
    {
      "id": "sc-original-03",
      "subject": "セキュリティ設計・事例練習",
      "question": "本番環境のデプロイ用CIに長期間有効な管理者アクセスキーが登録されている。漏えい時の影響を軽減し、通常運用も維持する設計は何か。",
      "choices": [
        "同じ管理者キーを全リポジトリに複製する",
        "キーをログへ表示する",
        "完全な管理者権限のまま有効期間を長くする",
        "CIの実行主体を連携認証し、対象操作に必要な短時間・最小権限の資格情報を発行する"
      ],
      "answer": "CIの実行主体を連携認証し、対象操作に必要な短時間・最小権限の資格情報を発行する",
      "explanation": "短期間の資格情報と最小権限により、長期の静的秘密や過大権限のリスクを削減できる。",
      "source": "独自事例・出題範囲 https://www.ipa.go.jp/shiken/kubun/sc.html",
      "sourceUrl": "https://www.ipa.go.jp/shiken/kubun/sc.html",
      "kind": "original-practice",
      "topic": null
    }
  ],
  "scope": "2026-12-30確認。初期問題集であり、全範囲網羅・合格保証・公式アプリを意味しない。 令和7年度秋期午前Ⅱ公開過去問23問＋独自事例3問。科目A-1共通問題・実試験科目Bの長文形式は未収録。",
  "format": "2026年度 CBT：科目A-1 30問50分、A-2 25問40分、Bは4問中2問を記述式150分。各科目原則60/100点以上（難易差による基準点変更の可能性あり）。2027年秋以降予定はA-1 30問45分、A-2 25問35分、B 12問120分（8問1答＋4問3答の20設問、多肢選択式）、全問必須、管理分野強化・A範囲再整理。新シラバス案は正式版公開待ち。",
  "reuse": "IPA公開過去問は、教育用途・試験制度の趣旨に沿う場合は原則として許諾や使用料不要。著作権放棄ではない。第三者の著作物が含まれる場合は別途権利確認。年度・期・試験名・科目・問番号を表示し、レイアウト変更を表示する。アプリのOSSライセンスはIPA問題本文には適用しない。",
  "sources": [
    "https://www.ipa.go.jp/shiken/kubun/sc.html",
    "https://www.ipa.go.jp/shiken/syllabus/gaiyou.html",
    "https://www.ipa.go.jp/shiken/syllabus/henkou/2026/20261222.html",
    "https://www.ipa.go.jp/shiken/faq.html",
    "https://www.ipa.go.jp/shiken/mondai-kaiotu/2025r07.html",
    "https://www.ipa.go.jp/shiken/mondai-kaiotu/nl10bi0000009lh8-att/2025r07a_sc_am2_qs.pdf",
    "https://www.ipa.go.jp/shiken/mondai-kaiotu/nl10bi0000009lh8-att/2025r07a_sc_am2_ans.pdf",
    "https://www.ipa.go.jp/shiken/2026/dbu78f00000072t7-att/08k_toku_06.pdf"
  ],
  "counts": {
    "ipa-public-past": 23,
    "original-practice": 3
  }
};
