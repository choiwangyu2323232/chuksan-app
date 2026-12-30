# 기록 서버

축산기사 공부 앱의 폰과 컴퓨터가 기록을 같이 쓰게 하는 작은 서버입니다. Cloudflare Workers와 D1 무료 범위에서 돕니다.

- `POST /api/sync` : `{code, since, book:{done, card, days}}`를 받아 합치고, `since` 뒤에 달라진 것을 돌려줍니다. `peek: true`면 개수만 알려 줍니다.
- 코드는 스무 글자입니다. 저장소에는 되돌릴 수 없는 값으로 바꿔 둡니다. 이름, 메일, 문제 글은 받지 않습니다.
- 코드는 50개까지 받습니다(`MAX_BOOKS`). 앱 주소는 `APPS`에 있습니다.
- 주소를 그냥 열면 저장소까지 이어졌는지 보입니다.

올리는 단추(이 폴더가 main에 있어야 합니다):

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/choiwangyu2323232/chuksan-app/tree/main/server)
