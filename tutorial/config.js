window.NAMA_TUTORIAL_CONFIG = {
  appId: 'namachu',
  assetBase: 'tutorial/img/',
  buttonImage: 'tutorial/img/tutorial-button.png',
  bridge: 'NamaChuTutorialBridge',
  introTitle: 'NamaChuの使い方',
  introText: 'チューナーと楽器測定の使い方を、実際の画面を触りながら案内しナマ。',
  chapters: [
    {
      id: 'intro', page: 'tuner', title: 'はじめに', desc: '画面の構成と、この案内の使い方', icon: 'wave', since: 1,
      steps: [
        { pose: 'wave', text: 'やあやあ！我こそは生物[ナマモノ] ナマ。NamaChuの案内役を仰せつかってナマ。この案内はいつでも✕ボタンでやめられて、やめた後も{{btnPos}}のボタンから見直せナマ。' },
        { target: '.app-tabs', pose: 'point', text: '画面は4つのタブに分かれてナマ。チューナー、音階記録、楽器測定、設定ナマ。上のタブを押して切り替えナマ。' },
        { mode: 'tap', target: '#micToggleBtn', pose: 'point', text: 'このアプリは音を聞き取って測るものナマ。🎤ボタンを押した時にマイクの使用許可を聞かれたら「許可」するナマ。許可しないと何も測れナマ。' },
        { target: '#nt-btn', pose: 'thumbs_up', text: 'この案内は、{{btnPos}}のこのボタンからいつでも開き直せナマ。新しい章が増えると赤い印が付きナマ。' }
      ]
    },
    {
      id: 'tuner', page: 'tuner', title: 'チューナー', desc: '音の合わせ方と、時間で見るグラフ', icon: 'yay', since: 1,
      steps: [
        { page: 'tuner', pose: 'wave', text: 'チューナーの章ナマ。音を出して、針と色で合わせる画面ナマ。この章で変えた内容は、終わったら元に戻りナマ。' },
        { page: 'tuner', target: '.meter-wrapper', pose: 'point', text: 'ここがアナログメーターナマ。針が中央の0に合うように音程を調整しナマ。左が低い（♭）、右が高い（♯）ナマ。' },
        { page: 'tuner', target: '.note-display', pose: 'point', text: 'ここが音名とセント（ズレの大きさ）と周波数の表示ナマ。合っているかどうかは色でも分かりナマ。' },
        { mode: 'tap', page: 'tuner', target: '#micToggleBtn', pose: 'point', text: 'マイクのオン／オフはこの🎤ボタンナマ。オンにすると聞き取りが始まりナマ。' },
        { page: 'tuner', target: '#refPitchPicker', mode: 'free', pose: 'point', text: 'ここが基準音の音名表示ナマ。上下に転がす（スクロール／スワイプ）と、基準にする音を変えられナマ。試しに転がしてみるナマ。' },
        { mode: 'tap', page: 'tuner', target: ['#refPitchBtn', '#soundBackBtn'], pose: 'point', text: '「基準音」は基準の音を鳴らすボタン、「返音」は今聞き取った音をそのまま鳴らし返すボタンナマ。合わせ具合を耳で確かめる時に使いナマ。' },
        { mode: 'tap', page: 'tuner', target: '#fullColorBtn', pose: 'point', text: '「全面色」は、画面全体がズレ具合に応じた色に変わる表示ナマ。楽器から目を離していても、合っているかどうかが色で分かりナマ。' },
        { page: 'tuner', target: '#timeGraph', pose: 'point', text: '下のグラフは、音のズレ（セント）の時間変化ナマ。「瞬間」ではなく、音がどう揺れて、どう落ち着いたかが見えナマ。このアプリの売りナマ。' },
        { page: 'tuner', target: '#instrumentBadge', mode: 'tap', pose: 'point', text: 'ここが楽器のバッジナマ。押すと楽器の選択画面が開きナマ。楽器の種類と音域レベルを選ぶと、移調と音域がその楽器に合いナマ。開いてみるナマ。閉じる時は「閉じる」ナマ。' },
        { mode: 'tap', page: 'tuner', target: '#rangePicker-tuner', pose: 'point', text: 'ここが音域レベルの切り替えナマ。楽器の音域のうち、どの範囲を主に使うかを押して選べナマ。' },
        { page: 'tuner', target: '#concertPitchBadge', pose: 'point', text: 'ここがコンサートピッチの表示ナマ（A＝442Hzなど）。設定タブで変えられナマ。' },
        { mode: 'tap', page: 'tuner', target: '#micDeviceSelectTuner', pose: 'point', text: 'ここがマイク入力の切り替えナマ。外付けマイクやインターフェースを使う時は、ここで選べナマ。' }
      ]
    },
    {
      id: 'record', page: 'record', title: '音階記録', desc: '吹いた音の流れを記録して見返す', icon: 'sparkle', since: 1,
      steps: [
        { page: 'record', pose: 'wave', text: '音階記録の章ナマ。吹いた音の流れをそのまま記録して、後から見返す画面ナマ。この章で変えた内容は、終わったら元に戻りナマ。' },
        { mode: 'tap', page: 'record', target: '#recBtn', pose: 'point', text: 'ここが録音ボタンナマ。押すと記録が始まって、吹いた音が音の高さごとに線で残りナマ。マイクがオンになっていないと記録できナマ。' },
        { page: 'record', target: '#recordCanvas', pose: 'point', text: 'ここが記録の表示ナマ。縦が音の高さ、横が時間ナマ。音の移り変わりがそのまま線になりナマ。' },
        { mode: 'tap', page: 'record', target: ['#toStartBtn', '#playBackBtn'], pose: 'point', text: 'ここが再生まわりナマ。▶で記録した流れを再生できて、⏮で最初に戻りナマ。' },
        { page: 'record', target: ['#zoomOutBtn', '#zoomInBtn'], mode: 'free', pose: 'point', text: 'ここが拡大と縮小ナマ。時間と音の高さの両方の表示範囲を変えられナマ。試しに押してみるナマ。' },
        { page: 'record', target: ['#saveRecordBtn', '#loadRecordBtn'], pose: 'point', text: 'ここが記録の保存と読み込みナマ。💾で今の記録に名前を付けて残せて、📂で呼び戻せナマ。' },
        { page: 'record', target: '#clearRecBtn', pose: 'point', text: '✕は記録の消去ナマ。今の記録が消えるので注意しナマ。' },
        { mode: 'tap', page: 'record', target: '#rangePicker-record', pose: 'point', text: 'こっちにも音域レベルがありナマ。記録の表示範囲を切り替えナマ。' }
      ]
    },
    {
      id: 'scale', page: 'scale', title: '楽器測定', desc: '全音域を測って楽器の癖を記録する', icon: 'thinking', since: 1,
      steps: [
        { page: 'scale', pose: 'wave', text: '楽器測定の章ナマ。楽器の全音域を1音ずつ測って、その楽器の音程の癖を丸ごと記録する機能ナマ。この章で変えた内容は、終わったら元に戻りナマ。' },
        { mode: 'tap', page: 'scale', target: '#scaleInstrumentBtn', pose: 'point', text: 'まず楽器を選ぶナマ。測る音の範囲が、その楽器の音域に合いナマ。' },
        { page: 'scale', target: '#scaleMiniTuner', pose: 'point', text: '測定の前に、まず基準音（A4など）で普通にチューニングしナマ。ここの小さなチューナーで合わせナマ。' },
        { mode: 'tap', page: 'scale', target: '#scaleStartBtn', pose: 'point', text: '「スタート」で測定開始ナマ。音域の順に、1音ずつ吹いていきナマ。' },
        { page: 'scale', pose: 'point', text: '1つの音につき3回測って平均する決まりナマ。測定を始めると音名の下に点が3つ出るので、点が3つ灯るまで同じ音を3回吹きナマ。' },
        { page: 'scale', pose: 'thinking', text: '測り方の約束ナマ。1回の測定として認められるのは、450ms（0.45秒）以上続いた音だけナマ。取り込んだ音は、吹き始めの不安定な部分を避けるため、前20％と後ろ10％が切り捨てられて、真ん中が平均されナマ。短く吹くより、まっすぐ長く吹く方が正確に測れナマ。' },
        { mode: 'tap', page: 'scale', target: '.scale-view-tabs', pose: 'point', text: '結果の表示はグラフとリストの2通りナマ。グラフは音域全体の癖が一目で分かり、リストは数字で確認できナマ。' },
        { page: 'scale', target: '#scaleCompareSection', pose: 'point', text: 'ここが比較の欄ナマ。測定結果を「保存」でファイルに残すと、他の測定と並べて比べられナマ。楽器ごとの変化や、リード・マウスピースを変えた時の違いを見るのに使いナマ。他の演奏者の記録と重ねれば、音程を合わせる時の参考にもなりナマ。' },
        { mode: 'tap', page: 'scale', target: '#scaleHelpBtn', pose: 'point', text: '右上の「？」には、この測定の詳しい説明がありナマ。' }
      ]
    },
    {
      id: 'settings', page: 'settings', title: '設定', desc: 'アプリ全体の細かい調整', icon: 'yay', since: 1, keepChanges: true,
      steps: [
        { page: 'settings', pose: 'wave', text: '設定の章ナマ。各項目の見出しを押すと中身が開閉しナマ。代表的なものを順に案内しナマ。この章での変更は、そのまま残りナマ。' },
        { mode: 'tap', page: 'settings', target: '#wakeLockPanel', pose: 'point', text: 'ここがスリープ防止ナマ。オンにすると、練習中に画面が勝手に消えなくなりナマ。' },
        { page: 'settings', target: '#concertPitchVal', mode: 'free', pose: 'point', prepare: 'openPitchCard', text: 'ここがコンサートピッチナマ。A4の周波数を決めナマ。所属する団体の基準（442Hzなど）に合わせておきナマ。試しに−と＋を押してみるナマ。' },
        { mode: 'tap', page: 'settings', target: '#inTuneStepper', pose: 'point', prepare: 'openPitchCard', text: 'ここがチューニング許容範囲ナマ。±何セントまでを「合っている」とみなすかの決まりナマ。' },
        { mode: 'tap', page: 'settings', target: '#card-notestyle', pose: 'point', text: 'ここが音名表記の項目ナマ。C D E…とドレミの切り替えと、表示移調（B♭管などの楽器用に、表示する音名をずらす設定）がありナマ。' },
        { mode: 'tap', page: 'settings', target: '#card-mic', pose: 'point', text: 'ここがマイク入力の項目ナマ。使用するマイクやインターフェースを選べナマ。' },
        { mode: 'tap', page: 'settings', target: '#card-theme', pose: 'point', text: 'ここがテーマの項目ナマ。アプリ全体の配色を変えられナマ。' },
        { page: 'settings', target: '#minVolumeSlider', mode: 'free', pose: 'point', prepare: 'openSensitivityCard', text: 'ここがマイク感度／閾値ナマ。小さい音を拾う下限（最小音量）と、音として認める確かさ（クラリティ閾値）を決めナマ。試しにスライダーを動かしてみるナマ。' },
        { page: 'settings', pose: 'thumbs_up', text: '感度で困ったら「感度の自動調整」ナマ。周りの静かさと楽器の音量を実際に測って、ちょうどよい感度を自動で決めてくれナマ。同じ項目の中にありナマ。' },
        { mode: 'tap', page: 'settings', target: '#card-extinput', pose: 'point', text: 'ここが外部機器の設定の項目ナマ。キーボードやMIDI機器などの合図で、再生／停止などを操作できナマ。' },
        { mode: 'tap', page: 'settings', target: '#card-data', pose: 'point', text: 'ここがデータ管理の項目ナマ。全データの出力・インポート・全消去がありナマ。機種変更の時の引き継ぎはここから行いナマ。' },
        { mode: 'tap', page: 'settings', target: '#card-install', pose: 'point', text: 'ここがアプリのインストールの項目ナマ。端末のホーム画面に置くためのボタンがありナマ。' }
      ]
    }
  ],
  en: {
    introTitle: 'How to use NamaTune',
    introText: 'I will show you how the tuner and the instrument measurement work, on the real screen, nama.',
    chapters: [
      {
        id: 'intro', page: 'tuner', title: 'Getting started', desc: 'The screen layout, and how this guide works', icon: 'wave', since: 1,
        steps: [
          { pose: 'wave', text: 'Well met! I am Nama, the creature [Namamono], nama. I will be your guide for NamaTune, nama. You can quit this guide anytime with the ✕ button, and open it again from the button at the {{btnPos}}, nama.' },
          { target: '.app-tabs', pose: 'point', text: 'The screen has four tabs, nama: Tuner, Note Record, Instrument Check, and Settings. Tap a tab at the top to switch, nama.' },
          { mode: 'tap', target: '#micToggleBtn', pose: 'point', text: 'This app listens to sound and measures it, nama. When tapping the 🎤 button asks for microphone permission, allow it, nama. Without it, nothing can be measured, nama.' },
          { target: '#nt-btn', pose: 'thumbs_up', text: 'You can reopen this guide anytime from this button at the {{btnPos}}, nama. When new chapters are added, it gets a red badge, nama.' }
        ]
      },
      {
        id: 'tuner', page: 'tuner', title: 'Tuner', desc: 'Tuning by needle and colour, and the time graph', icon: 'yay', since: 1,
        steps: [
          { page: 'tuner', pose: 'wave', text: 'The Tuner chapter, nama. Play a note and match it with the needle and the colours, nama. Anything you change in this chapter is put back when it ends, nama.' },
          { page: 'tuner', target: '.meter-wrapper', pose: 'point', text: 'The analogue meter, nama. Adjust your pitch until the needle sits at 0 in the centre, nama. Left is flat (♭), right is sharp (♯), nama.' },
          { page: 'tuner', target: '.note-display', pose: 'point', text: 'The note name, the cents (how far off you are), and the frequency, nama. The colour also tells you whether you are in tune, nama.' },
          { mode: 'tap', page: 'tuner', target: '#micToggleBtn', pose: 'point', text: 'The microphone turns on and off with this 🎤 button, nama. Turn it on and the listening starts, nama.' },
          { page: 'tuner', target: '#refPitchPicker', mode: 'free', pose: 'point', text: 'The reference note display, nama. Roll it up or down (scroll or swipe) to change which note is the reference, nama. Try rolling it, nama.' },
          { mode: 'tap', page: 'tuner', target: ['#refPitchBtn', '#soundBackBtn'], pose: 'point', text: '"Reference" plays the reference tone, and "Sound Back" plays back the note you just played, as heard, nama. Use them to check the match by ear, nama.' },
          { mode: 'tap', page: 'tuner', target: '#fullColorBtn', pose: 'point', text: '"Full Colour" turns the whole screen into a colour that follows how far off you are, nama. You can tell whether you are in tune without looking at the instrument, nama.' },
          { page: 'tuner', target: '#timeGraph', pose: 'point', text: 'The graph below shows how the cents change over time, nama. Not just the instant: you can see how the note wobbled and how it settled, nama. That is this app\'s speciality, nama.' },
          { page: 'tuner', target: '#instrumentBadge', mode: 'tap', pose: 'point', text: 'The instrument badge, nama. Tap it and the instrument picker opens, nama. Pick the instrument family, the instrument, and the range level, and the transposition and range fit that instrument, nama. Try opening it, nama. Use "Close" to close it, nama.' },
          { mode: 'tap', page: 'tuner', target: '#rangePicker-tuner', pose: 'point', text: 'The range level switch, nama. Tap to choose which part of the instrument\'s range you mainly use, nama.' },
          { page: 'tuner', target: '#concertPitchBadge', pose: 'point', text: 'The concert pitch display, nama (such as A = 442 Hz). You can change it in the Settings tab, nama.' },
          { mode: 'tap', page: 'tuner', target: '#micDeviceSelectTuner', pose: 'point', text: 'The microphone input switch, nama. When you use an external microphone or an interface, choose it here, nama.' }
        ]
      },
      {
        id: 'record', page: 'record', title: 'Note Record', desc: 'Record the flow of notes you played and review it', icon: 'sparkle', since: 1,
        steps: [
          { page: 'record', pose: 'wave', text: 'The Note Record chapter, nama. This screen records the flow of the notes you play, just as they happened, so you can look back at them, nama. Anything you change in this chapter is put back when it ends, nama.' },
          { mode: 'tap', page: 'record', target: '#recBtn', pose: 'point', text: 'The record button, nama. Tap it and the recording starts; every note you play stays as a line at its pitch, nama. The microphone has to be on to record, nama.' },
          { page: 'record', target: '#recordCanvas', pose: 'point', text: 'The recording display, nama. Up and down is pitch, left and right is time, nama. The way the notes moved stays as a line, nama.' },
          { mode: 'tap', page: 'record', target: ['#toStartBtn', '#playBackBtn'], pose: 'point', text: 'The playback controls, nama. ▶ plays the recorded flow back, and ⏮ returns to the start, nama.' },
          { page: 'record', target: ['#zoomOutBtn', '#zoomInBtn'], mode: 'free', pose: 'point', text: 'Zoom out and zoom in, nama. They change the range shown, both in time and in pitch, nama. Try tapping them, nama.' },
          { page: 'record', target: ['#saveRecordBtn', '#loadRecordBtn'], pose: 'point', text: 'Saving and loading recordings, nama. 💾 keeps the current recording under a name, and 📂 brings one back, nama.' },
          { page: 'record', target: '#clearRecBtn', pose: 'point', text: '✕ clears the recording, nama. The current recording is lost, so be careful, nama.' },
          { mode: 'tap', page: 'record', target: '#rangePicker-record', pose: 'point', text: 'There is a range level here too, nama. It switches the pitch range the recording shows, nama.' }
        ]
      },
      {
        id: 'scale', page: 'scale', title: 'Instrument Check', desc: 'Measure the whole range and record the instrument\'s habits', icon: 'thinking', since: 1,
        steps: [
          { page: 'scale', pose: 'wave', text: 'The Instrument Check chapter, nama. It measures your instrument note by note across its whole range and records the instrument\'s pitch habits in full, nama. Anything you change in this chapter is put back when it ends, nama.' },
          { mode: 'tap', page: 'scale', target: '#scaleInstrumentBtn', pose: 'point', text: 'First, choose the instrument, nama. The notes to measure will match that instrument\'s range, nama.' },
          { page: 'scale', target: '#scaleMiniTuner', pose: 'point', text: 'Before measuring, tune up as usual on the reference note (such as A4), nama. Use this small tuner here, nama.' },
          { mode: 'tap', page: 'scale', target: '#scaleStartBtn', pose: 'point', text: '"Start" begins the measurement, nama. Play one note at a time, in range order, nama.' },
          { page: 'scale', pose: 'point', text: 'Each note is measured 3 times and averaged, nama. When the measurement starts, 3 dots appear under the note name; play the same note 3 times, until all 3 dots are lit, nama.' },
          { page: 'scale', pose: 'thinking', text: 'The measurement rules, nama. A note only counts if it lasts at least 450 ms (0.45 sec), nama. From the sound taken in, the first 20% and the last 10% are cut away to avoid the unstable start of the blow, and the middle is averaged, nama. A straight, long note measures more accurately than a short one, nama.' },
          { mode: 'tap', page: 'scale', target: '.scale-view-tabs', pose: 'point', text: 'The results show as a graph or a list, nama. The graph shows the habits of the whole range at a glance, and the list lets you check the numbers, nama.' },
          { page: 'scale', target: '#scaleCompareSection', pose: 'point', text: 'The Compare section, nama. Save a measurement to a file, and you can line it up against another measurement, nama. Use it to see the differences between instruments, or what a different reed or mouthpiece does, nama. Layer another player\'s record over yours and it can guide pitch matching, nama.' },
          { mode: 'tap', page: 'scale', target: '#scaleHelpBtn', pose: 'point', text: 'The "?" at the top right holds a fuller explanation of this measurement, nama.' }
        ]
      },
      {
        id: 'settings', page: 'settings', title: 'Settings', desc: 'Fine adjustments for the whole app', icon: 'yay', since: 1, keepChanges: true,
        steps: [
          { page: 'settings', pose: 'wave', text: 'The Settings chapter, nama. Tap a section\'s heading to open or close it, nama. I will walk you through the main ones, nama. Changes you make in this chapter stay as they are, nama.' },
          { mode: 'tap', page: 'settings', target: '#wakeLockPanel', pose: 'point', text: 'Keep Screen On, nama. Turn it on and the screen will not go dark in the middle of practice, nama.' },
          { page: 'settings', target: '#concertPitchVal', mode: 'free', pose: 'point', prepare: 'openPitchCard', text: 'The concert pitch, nama. It sets the frequency of A4, nama. Match it to your group\'s standard (such as 442 Hz), nama. Try tapping − and +, nama.' },
          { mode: 'tap', page: 'settings', target: '#inTuneStepper', pose: 'point', prepare: 'openPitchCard', text: 'The in-tune range, nama. It decides within how many cents either way still counts as "in tune", nama.' },
          { mode: 'tap', page: 'settings', target: '#card-notestyle', pose: 'point', text: 'The Note Name Style section, nama. It switches between C D E... and Do Re Mi, and holds the display transposition (shifting the note names shown, for instruments such as B♭ ones), nama.' },
          { mode: 'tap', page: 'settings', target: '#card-mic', pose: 'point', text: 'The Microphone Input section, nama. Choose the microphone or interface to use, nama.' },
          { mode: 'tap', page: 'settings', target: '#card-theme', pose: 'point', text: 'The Theme section, nama. It changes the colours of the whole app, nama.' },
          { page: 'settings', target: '#minVolumeSlider', mode: 'free', pose: 'point', prepare: 'openSensitivityCard', text: 'Microphone sensitivity and thresholds, nama. They set the floor for picking up quiet sounds (Min Volume) and how sure a sound must be to count as a note (Clarity), nama. Try moving a slider, nama.' },
          { page: 'settings', pose: 'thumbs_up', text: 'If sensitivity troubles you, there is "Auto-Calibrate Sensitivity", nama. It actually measures how quiet your surroundings are and how loud your instrument is, and picks a good sensitivity for you, nama. It lives in the same section, nama.' },
          { mode: 'tap', page: 'settings', target: '#card-extinput', pose: 'point', text: 'The External Device Settings section, nama. Signals from a keyboard or a MIDI device can work Play / Stop and more, nama.' },
          { mode: 'tap', page: 'settings', target: '#card-data', pose: 'point', text: 'The Data Management section, nama. Export all data, import it, or clear it all, nama. Moving to a new phone starts here, nama.' },
          { mode: 'tap', page: 'settings', target: '#card-install', pose: 'point', text: 'The Install App section, nama. It holds the button for putting the app on your device\'s home screen, nama.' }
        ]
      }
    ]
  }
};
