import Phaser from 'phaser';
import './style.css';

const COLORS = {
  Red: 0xe85e58, Yellow: 0xf2c84b, Blue: 0x568bdb,
  Orange: 0xef914a, Green: 0x61ad74, Purple: 0x9a70bf, White: 0xf8f5e9,
  Sunflower: 0xf3b933, Mint: 0x83cdb1, Berry: 0xd9577e, Moon: 0xb9c7e9,
};
const MIX = {
  'Blue+Red': 'Purple', 'Red+Yellow': 'Orange', 'Blue+Yellow': 'Green',
  'Orange+Purple': 'Berry', 'Green+Orange': 'Sunflower', 'Green+Purple': 'Mint',
  'Blue+White': 'Moon', 'Red+White': 'Berry', 'Yellow+White': 'Sunflower',
  'Green+White': 'Mint', 'Purple+White': 'Moon', 'Orange+White': 'Sunflower',
};
const levels = [
  { title: 'A colourful hello', task: 'Feed the pigeon 3 seeds it likes.', likes: ['Red', 'Yellow', 'Orange'], dislikes: [], poison: [], target: 3, goal: '3 happy pecks' },
  { title: 'Garden party', task: 'Make 4 good choices. Watch out for the purple berries!', likes: ['Green', 'Yellow', 'Mint'], dislikes: ['Blue'], poison: ['Purple'], target: 4, goal: '4 good pecks' },
  { title: 'Rainbow picnic', task: 'Earn 5 happy pecks. The dark berries are poisonous!', likes: ['Orange', 'Purple', 'Berry', 'Sunflower'], dislikes: ['Blue'], poison: ['Green'], target: 5, goal: '5 happy pecks' },
];

class FeedGame extends Phaser.Scene {
  constructor() { super('feed'); this.levelIndex = 0; this.score = 0; this.bad = 0; this.selected = null; this.tiles = []; this.round = 0; }
  create() {
    this.cameras.main.setBackgroundColor('#f6eedc');
    this.add.rectangle(0, 0, 900, 760, 0xf6eedc).setOrigin(0);
    this.drawShell(); this.startLevel(0);
    this.scale.on('resize', () => this.layout());
  }
  drawShell() {
    this.titleText = this.add.text(30, 22, 'FEED THE PIGEON', { fontFamily: 'Trebuchet MS, sans-serif', fontSize: '28px', fontStyle: 'bold', color: '#33443d' });
    this.subtitleText = this.add.text(31, 56, 'A little colour-mixing game', { fontFamily: 'Trebuchet MS, sans-serif', fontSize: '15px', color: '#718078' });
    this.levelText = this.add.text(32, 102, '', { fontFamily: 'Trebuchet MS, sans-serif', fontSize: '20px', fontStyle: 'bold', color: '#33443d' });
    this.taskText = this.add.text(32, 133, '', { fontFamily: 'Trebuchet MS, sans-serif', fontSize: '16px', color: '#596b61', wordWrap: { width: 510 } });
    this.boardBg = this.add.rectangle(285, 413, 500, 470, 0xe9dfca).setStrokeStyle(2, 0xd7cbb2);
    this.gridGraphics = this.add.graphics();
    this.pigeon = this.add.container(665, 370);
    this.drawPigeon();
    this.statusText = this.add.text(560, 505, 'Tap two seeds to mix them', { fontFamily: 'Trebuchet MS, sans-serif', fontSize: '15px', color: '#596b61', align: 'center', wordWrap: { width: 220 } }).setOrigin(0.5);
    this.scoreText = this.add.text(560, 550, '', { fontFamily: 'Trebuchet MS, sans-serif', fontSize: '16px', fontStyle: 'bold', color: '#33443d', align: 'center' }).setOrigin(0.5);
    this.mixLabel = this.add.text(565, 618, 'HOW COLOURS MIX', { fontFamily: 'Trebuchet MS, sans-serif', fontSize: '13px', fontStyle: 'bold', color: '#718078' }).setOrigin(0.5);
    this.paletteText = this.add.text(565, 644, '🔴 Red + 🟡 Yellow = 🟠 Orange\n🔵 Blue + 🟡 Yellow = 🟢 Green\n🔵 Blue + 🔴 Red = 🟣 Purple', { fontFamily: 'Trebuchet MS, sans-serif', fontSize: '13px', color: '#596b61', align: 'center', lineSpacing: 7 }).setOrigin(0.5);
    this.mixLabel.setVisible(false);
    this.paletteText.setVisible(false);
    this.levelButton = this.add.text(752, 28, '↻  Restart', { fontFamily: 'Trebuchet MS, sans-serif', fontSize: '14px', color: '#596b61', backgroundColor: '#e9dfca', padding: { x: 12, y: 9 } }).setOrigin(1, 0).setInteractive({ useHandCursor: true });
    this.levelButton.on('pointerdown', () => this.startLevel(this.levelIndex));
    this.helpButton = this.add.text(0, 0, '?', { fontFamily: 'Trebuchet MS, sans-serif', fontSize: '18px', fontStyle: 'bold', color: '#33443d', backgroundColor: '#e9dfca', padding: { x: 12, y: 5 } }).setOrigin(1, 0).setInteractive({ useHandCursor: true });
    this.helpButton.setDepth(100);
    this.helpButton.on('pointerdown', () => this.toggleHelp());

    this.helpBackdrop = this.add.rectangle(0, 0, 1, 1, 0x18231f, 0.62).setOrigin(0).setInteractive();
    this.helpBackdrop.on('pointerdown', () => this.toggleHelp(false));
    this.helpPanel = this.add.rectangle(0, 0, 1, 1, 0xf6eedc, 0.97).setStrokeStyle(3, 0xd7cbb2);
    this.helpTitle = this.add.text(0, 0, 'HOW COLOURS MIX', { fontFamily: 'Trebuchet MS, sans-serif', fontSize: '20px', fontStyle: 'bold', color: '#33443d', align: 'center' }).setOrigin(0.5);
    this.helpText = this.add.text(0, 0, 'Tap two seeds to mix them.\n\nRed + Yellow = Orange\nBlue + Yellow = Green\nBlue + Red = Purple\n\nSeed names are shown under each colour.', { fontFamily: 'Trebuchet MS, sans-serif', fontSize: '16px', color: '#596b61', align: 'center', lineSpacing: 8, wordWrap: { width: 340 } }).setOrigin(0.5);
    this.helpClose = this.add.text(0, 0, 'Got it', { fontFamily: 'Trebuchet MS, sans-serif', fontSize: '16px', fontStyle: 'bold', color: '#ffffff', backgroundColor: '#697b6d', padding: { x: 20, y: 10 } }).setOrigin(0.5).setInteractive({ useHandCursor: true });
    this.helpClose.on('pointerdown', () => this.toggleHelp(false));
    this.helpOverlay = this.add.container(0, 0, [this.helpBackdrop, this.helpPanel, this.helpTitle, this.helpText, this.helpClose]).setDepth(90).setVisible(false);
    this.input.keyboard?.on('keydown-ESC', () => this.toggleHelp(false));
  }
  drawPigeon() {
    const g = this.add.graphics();
    g.fillStyle(0x697b7d); g.fillEllipse(0, 35, 122, 91); g.fillCircle(23, -18, 46); // body and head
    g.fillStyle(0x536466); g.fillEllipse(-16, 43, 74, 46);
    g.fillStyle(0xe4ae4f); g.fillTriangle(61, -20, 91, -12, 61, -6);
    g.fillStyle(0xffffff); g.fillCircle(35, -28, 8); g.fillStyle(0x263531); g.fillCircle(38, -28, 3);
    g.fillStyle(0xc95b57); g.fillEllipse(-17, 81, 23, 8); g.fillEllipse(21, 81, 23, 8);
    this.pigeon.add(g);
    this.pigeonLabel = this.add.text(665, 462, 'Pip the pigeon', { fontFamily: 'Trebuchet MS, sans-serif', fontSize: '17px', fontStyle: 'bold', color: '#33443d' }).setOrigin(0.5);
    this.feedZone = this.add.zone(665, 370, 150, 155).setInteractive({ useHandCursor: true });
    this.feedZone.on('pointerdown', () => this.feedSelected());
  }
  startLevel(index) {
    this.levelIndex = index; this.level = levels[index]; this.score = 0; this.bad = 0; this.round = 0; this.selected = null;
    this.levelText.setText(`Level ${index + 1} · ${this.level.title}`); this.taskText.setText(this.level.task);
    this.statusText.setText('Tap two seeds to mix them'); this.clearTiles(); this.makeBoard(); this.updateScore();
  }
  makeBoard() {
    const pool = ['Red', 'Yellow', 'Blue', 'Red', 'Yellow', 'Blue', 'White', 'Green', 'Orange', 'Purple', 'Mint', 'Sunflower', 'Berry', 'Moon', 'Yellow', 'Blue'];
    Phaser.Utils.Array.Shuffle(pool);
    this.tiles = pool.map((kind, i) => this.makeTile(kind, i)); this.layout();
  }
  makeTile(kind, i) {
    const c = this.add.container(0, 0); c.kind = kind; c.index = i;
    const shadow = this.add.ellipse(2, 5, 65, 58, 0x55645a, 0.13);
    const shell = this.add.ellipse(0, 0, 62, 56, COLORS[kind]).setStrokeStyle(2, 0xffffff, 0.78);
    const shine = this.add.ellipse(-11, -12, 13, 7, 0xffffff, 0.42).setRotation(-0.45);
    const label = this.add.text(0, 35, kind, { fontFamily: 'Trebuchet MS, sans-serif', fontSize: '12px', fontStyle: 'bold', color: '#34433d', backgroundColor: '#f6eedc', padding: { x: 4, y: 2 } }).setOrigin(0.5);
    c.add([shadow, shell, shine, label]); c.shell = shell; c.label = label;
    const zone = this.add.zone(0, 0, 72, 76).setInteractive({ useHandCursor: true }); c.add(zone);
    zone.on('pointerdown', () => this.selectTile(c)); return c;
  }
  selectTile(tile) {
    if (!tile.active) return;
    if (!this.selected || !this.selected.active) { this.selectOne(tile); return; }
    if (this.selected === tile) { this.selectOne(null); return; }
    const first = this.selected; this.selectOne(null); this.merge(first, tile);
  }
  selectOne(tile) {
    if (this.selected?.active) this.selected.shell.setStrokeStyle(2, 0xffffff, 0.78).setScale(1);
    this.selected = tile;
    if (tile) { tile.shell.setStrokeStyle(4, 0x526a5c).setScale(1.09); this.statusText.setText(`Selected ${tile.kind}. Pick another seed to mix!`); }
    else this.statusText.setText('Tap two seeds to mix them');
  }
  merge(a, b) {
    const kinds = [a.kind, b.kind].sort(); let result = MIX[kinds.join('+')];
    if (!result && a.kind === b.kind) result = a.kind;
    if (!result) { this.statusText.setText(`${a.kind} and ${b.kind} don't make a new colour. Try a primary-colour pair!`); this.tweens.add({ targets: [a, b], x: '+=5', yoyo: true, repeat: 2, duration: 45 }); return; }
    const keep = a.index < b.index ? a : b, remove = keep === a ? b : a;
    this.tweens.add({ targets: remove, scale: 0, alpha: 0, duration: 130, onComplete: () => remove.destroy() });
    keep.kind = result; keep.shell.setFillStyle(COLORS[result]); keep.label.setText(result);
    this.statusText.setText(`${a.kind} + ${b.kind} makes ${result}!`); this.selectOne(null); this.round++; this.layout();
  }
  feedSelected() {
    if (!this.selected?.active) { this.statusText.setText('Choose a seed first, then tap Pip to feed it.'); return; }
    const tile = this.selected; const kind = tile.kind; this.selectOne(null);
    if (this.level.poison.includes(kind)) { this.bad++; this.statusText.setText(`Oh no! ${kind} was poisonous. Pip needs a little rest.`); }
    else if (this.level.likes.includes(kind)) { this.score++; this.statusText.setText(`Yum! Pip loves ${kind}. Great colour choice!`); }
    else { this.score = Math.max(0, this.score - 1); this.statusText.setText(`${kind} is safe, but Pip likes other colours more. Try mixing!`); }
    this.tweens.add({ targets: tile, scale: 0, alpha: 0, duration: 170, onComplete: () => { tile.destroy(); this.refill(tile.index); } });
    this.updateScore();
    if (this.score >= this.level.target) this.finishLevel(true);
    else if (!this.tiles.some(t => t.active && t !== tile)) this.finishLevel(false);
  }
  refill(index) {
    const choices = ['Red', 'Yellow', 'Blue', 'White', 'Green', 'Orange', 'Purple', 'Mint', 'Sunflower', 'Berry', 'Moon'];
    const tile = this.makeTile(Phaser.Utils.Array.GetRandom(choices), index); this.tiles[index] = tile; this.layout();
  }
  finishLevel(won) {
    const message = won ? `Pip is full and happy! You did it!` : 'The board is empty. Let’s try that level again!';
    this.statusText.setText(message);
    if (won && this.levelIndex < levels.length - 1) {
      this.time.delayedCall(1000, () => { this.startLevel(this.levelIndex + 1); this.statusText.setText('Level complete! New garden, new colour puzzle.'); });
    } else if (won) this.time.delayedCall(900, () => this.startLevel(0));
    else this.time.delayedCall(900, () => this.startLevel(this.levelIndex));
  }
  updateScore() { this.scoreText.setText(`💛 ${this.score} / ${this.level.target} happy pecks`); }
  toggleHelp(show = !this.helpOverlay.visible) { this.helpOverlay.setVisible(show); }
  clearTiles() { for (const tile of this.tiles) tile.destroy(); this.tiles = []; }
  layout() {
    if (!this.tiles?.length) return;
    const width = this.scale.width || 900, height = this.scale.height || 760;
    const mobile = width < 700;
    const boardX = mobile ? width / 2 : Math.max(280, width * 0.32);
    const boardY = mobile ? 385 : height * 0.55;
    const boardWidth = mobile ? width - 24 : Math.min(540, width * 0.57);
    const panelX = mobile ? width / 2 : boardX + boardWidth / 2 + (width - boardX - boardWidth / 2) / 2;
    const panelY = mobile ? 770 : height * 0.48;
    const pigeonY = mobile ? 650 : height * 0.47;

    this.titleText.setPosition(mobile ? 18 : 30, 20).setFontSize(mobile ? '24px' : '28px');
    this.subtitleText.setPosition(mobile ? 19 : 31, 54);
    this.levelText.setPosition(mobile ? 19 : 32, 91).setFontSize(mobile ? '18px' : '20px');
    this.taskText.setPosition(mobile ? 19 : 32, 120).setWordWrapWidth(mobile ? width - 38 : Math.min(510, width * 0.58));
    this.levelButton.setText(mobile ? '↻' : '↻  Restart').setPosition(width - 18, 22);
    this.helpButton.setPosition(width - (mobile ? 62 : 138), 22);
    this.boardBg.setPosition(boardX, boardY).setSize(boardWidth, mobile ? 450 : Math.min(470, height - 220));
    this.pigeon.setPosition(panelX, pigeonY);
    this.feedZone.setPosition(panelX, pigeonY);
    this.pigeonLabel.setPosition(panelX, pigeonY + 92);
    this.statusText.setPosition(panelX, panelY).setWordWrapWidth(mobile ? width - 48 : 230);
    this.scoreText.setPosition(panelX, panelY + 46);
    this.mixLabel.setPosition(panelX, panelY + 106);
    this.paletteText.setPosition(panelX, panelY + 143);

    this.helpBackdrop.setSize(width, height);
    this.helpPanel.setPosition(width / 2, height / 2).setSize(Math.min(width - 32, 440), Math.min(height - 40, 390));
    this.helpTitle.setPosition(width / 2, height / 2 - 135);
    this.helpText.setPosition(width / 2, height / 2 - 15).setWordWrapWidth(Math.min(width - 72, 360));
    this.helpClose.setPosition(width / 2, height / 2 + 145);

    const gap = mobile ? Math.min((boardWidth - 68) / 3, 98) : Math.min(102, (boardWidth - 80) / 3);
    const startX = boardX - gap * 1.5, startY = boardY - 126;
    this.gridGraphics.clear();
    for (const tile of this.tiles) if (tile.active) { const i = tile.index; tile.setPosition(startX + (i % 4) * gap, startY + Math.floor(i / 4) * (mobile ? 78 : 84)); }
  }
}

new Phaser.Game({ type: Phaser.AUTO, parent: 'game', width: 900, height: 760, backgroundColor: '#f6eedc', scale: { mode: Phaser.Scale.RESIZE, autoCenter: Phaser.Scale.CENTER_BOTH }, scene: FeedGame });
