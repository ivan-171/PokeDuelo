from pathlib import Path
from PIL import Image
from io import BytesIO
import base64,json
p=Path(__file__).parent
ids={'P':25,'O':95,'A':65,'R':78,'C':123,'S':94}
sprites={}
for k,id in ids.items():
    src=json.loads((p/'sprite-source.json').read_text())
    img=Image.open(BytesIO(base64.b64decode(src[str(id)]))).convert('RGBA')
    img=img.crop(img.getbbox())
    b=BytesIO();img.save(b,format='PNG');sprites[k]='data:image/png;base64,'+base64.b64encode(b.getvalue()).decode()
theme=(p/'arena-theme.css').read_text().replace('/*FONT*/',base64.b64encode((p/'BarlowCondensed-Bold.woff').read_bytes()).decode())
s=(p/'shell.html').read_text().replace('/*ARENA_THEME*/',theme).replace('/*ENGINE*/',(p/'engine.js').read_text()).replace('/*BOT*/',(p/'bot.js').read_text()).replace('/*CUP*/',(p/'cup.js').read_text()).replace('/*LEAGUE*/',(p/'league.js').read_text()).replace('/*SEASON_HALL*/',(p/'season-hall.js').read_text()).replace('/*REPLAY*/',(p/'replay.js').read_text()).replace('/*TACTICS*/',(p/'tactics.js').read_text()).replace('/*TRAINING*/',(p/'training.js').read_text().replace('/*PUZZLES*/[]', (p/'training-data.json').read_text().strip()).replace('/*DAILY*/[]',(p/'daily-data.json').read_text().strip())).replace('/*BACKUP*/',(p/'backup.js').read_text()).replace('/*MEDALS*/',(p/'medals.js').read_text()).replace('/*RIVAL*/',(p/'rival.js').read_text()).replace('/*PERSONAL*/',(p/'personal-practice.js').read_text()).replace('/*INITIATION*/',(p/'initiation.js').read_text()).replace('/*ASSETS*/','const Sprites='+json.dumps(sprites)+';').replace('/*UI*/',(p/'ui.js').read_text())
(p/'index.html').write_text(s)
