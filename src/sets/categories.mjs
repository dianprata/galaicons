// The gallery reads categories in this order. Keep each family together,
// starting with the base icon, then its variants and opposite pairs.
export default {
  general: ['General', 'home', `
    home home-plus home-check home-heart home-window home-lock home-search home-star
    search search-check search-x search-more
    heart heart-plus heart-minus heart-check heart-sparkle
    star star-half star-off sparkles
    bookmark bookmark-plus bookmark-minus bookmark-check bookmark-heart
    bookmark-list bookmark-clock bookmark-star bookmark-x
    eye eye-off
    settings sliders filter filter-plus filter-x
    toggle-left toggle-right
    grid grid-compact grid-plus grid-check grid-edit grid-x
    list list-check list-ordered list-plus list-minus list-search list-filter list-x
    layers menu
    tabs input-field dropdown table table-add-row table-add-column table-freeze-column accordion carousel
    checkbox-list form form-submit radio-group radio-button-selected
    text-area combo-box input-number input-otp range-slider
    stepper pagination tooltip context-menu dialog bottom-sheet banner
    panel-left-open panel-left-close panel-right-open panel-right-close
    loader loader-dots progress-bar hourglass progress-ring skeleton-loading empty-state
    more more-vertical more-circle more-square
    grip-horizontal grip-vertical
    flag pin pin-off cursor-click hand reduced-motion
  `],
  actions: ['Actions', 'edit', `
    plus plus-circle plus-square plus-minus
    minus minus-circle minus-square equal
    check check-circle check-square check-check
    close x-circle x-square ban
    edit save-as
    trash trash-restore trash-x trash-empty trash-clock
    copy copy-check copy-x copy-link copy-code duplicate paste cut replace
    select-all deselect move
    group ungroup bring-to-front send-to-back
    download upload share
    import export sync
    link link-plus link-check link-x unlink
    log-in log-out
    undo undo-circle redo redo-circle history
    reply forward
    backspace enter
    zoom-in zoom-out focus
    maximize shrink fullscreen
  `],
  datetime: ['Date & Time', 'calendar', `
    calendar calendar-plus calendar-minus calendar-check calendar-x calendar-day calendar-range
    calendar-week calendar-month calendar-previous calendar-next
    calendar-clock calendar-search calendar-heart calendar-star
    calendar-edit calendar-repeat calendar-event calendar-alert calendar-lock
    calendar-user calendar-pin calendar-off calendar-sync calendar-year
    clock clock-fast clock-plus clock-minus clock-check clock-alert clock-pause clock-slow
    alarm-clock alarm-plus alarm-check alarm-x alarm-snooze alarm-ring
    stopwatch stopwatch-lap timer timer-start timer-reset
    world-clock digital-clock hourglass-end sundial
  `],
  notifications: ['Notifications', 'bell', `
    bell bell-plus bell-minus bell-check bell-alert
    bell-x bell-ring bell-snooze bell-dot bell-heart
    bell-settings bell-clock bell-star bell-lock bell-search
    notification-stack notification-read notification-clear notification-pin do-not-disturb
    alert alert-circle alert-octagon info info-square help help-square
    megaphone megaphone-off megaphone-plus
  `],

  arrows: ['Arrows', 'arrow-right', `
    arrow-left arrow-right arrow-up arrow-down
    arrow-up-left arrow-up-right arrow-down-left arrow-down-right
    arrow-to-left arrow-to-right arrow-to-up arrow-to-down
    arrow-left-circle arrow-right-circle arrow-up-circle arrow-down-circle
    arrow-up-left-circle arrow-up-right-circle arrow-down-left-circle arrow-down-right-circle
    arrow-left-square arrow-right-square arrow-up-square arrow-down-square
    corner-up-right corner-right-down corner-down-left corner-left-up
    u-turn-up u-turn-down
    move-horizontal move-vertical
    swap swap-vertical
    rotate-left rotate-right
    sort-ascending sort-descending
  `],
  navigation: ['Navigation', 'compass', `
    navigation navigation-bar navigation-rail compass breadcrumbs menu-open
    chevron-left chevron-right chevron-up chevron-down
    chevron-left-circle chevron-right-circle chevron-up-circle chevron-down-circle
    chevron-left-square chevron-right-square chevron-up-square chevron-down-square
    chevrons-left chevrons-right chevrons-up chevrons-down
    expand minimize
    external-link refresh pull-to-refresh
    scrollbar-horizontal scrollbar-vertical
    swipe-left swipe-right swipe-up swipe-down
    tap tap-and-hold double-tap drag-and-drop pinch-zoom
  `],
  users: ['Users', 'user', `
    user user-plus user-minus user-check user-x user-heart user-edit user-alert user-circle
    user-square user-card user-scan user-search user-clock user-settings
    user-lock user-shield user-key user-ban
    user-star user-crown user-tag user-pin
    user-message user-online user-offline
    user-mail user-download user-upload user-more user-share user-code
    user-voice user-question user-book user-off user-tie
    users users-plus users-minus users-check users-group
    users-switch users-chat users-link users-tree users-search users-shield users-x users-heart contact
  `],
  communication: ['Communication', 'chat', `
    chat chat-plus chat-check chat-x chat-heart chat-alert chat-typing chat-bolt
    chat-minus chat-text chat-pin chat-star chat-search chat-clock chat-lock chat-edit
    chat-voice chat-image chat-user chat-question chat-reply chat-forward chat-smile chat-off
    messages mention-bubble quote send
    mail mail-open mail-plus mail-check mail-x mail-heart mail-unread mail-more
    mail-minus mail-alert mail-star mail-search mail-lock mail-clock mail-send mail-download mail-edit mail-off
    mailbox at-sign
    inbox inbox-in inbox-out
    phone phone-call phone-plus phone-check phone-x phone-incoming phone-outgoing
    phone-minus phone-pause phone-forwarded phone-missed phone-clock phone-off phone-end
    voicemail dialpad headset
  `],
  emoji: ['Emoji', 'smile', `
    smile frown
    face-neutral face-laugh face-wink face-surprised face-angry face-sleep
    face-love face-star face-cool face-cry face-dizzy face-confused face-kiss face-zipper face-tongue face-blush
    thumbs-up thumbs-down
  `],
  files: ['Files', 'folder', `
    folder folder-open folder-plus folder-minus folder-check folder-x folder-heart
    folder-download folder-upload folder-lock
    folder-key folder-search folder-edit folder-share folder-clock folder-star folder-link
    folder-image folder-code folder-music folder-cloud folder-user
    folder-move folder-tree folder-sync folder-archive folder-more folder-video folder-warning folder-list
    file file-text file-plus file-minus file-check file-x file-heart file-download file-upload
    file-edit file-code file-video file-spreadsheet file-archive
    file-image file-audio file-pdf file-scan file-signature file-chart file-list
    file-search file-clock file-star file-share file-link file-copy file-arrow-right
    file-lock file-shield file-warning file-question
    file-user file-key file-music file-cloud file-sync file-more files
    clipboard clipboard-plus clipboard-check clipboard-x clipboard-alert clipboard-list
    clipboard-minus clipboard-search clipboard-clock clipboard-edit clipboard-heart
    paperclip save archive
    database database-plus database-minus database-check
    database-lock database-upload database-download database-search database-x
    hard-drive
    cloud cloud-plus cloud-check cloud-x cloud-download cloud-upload cloud-lock cloud-more
    cloud-search cloud-sync cloud-share cloud-alert cloud-link cloud-code
  `],
  weather: ['Weather', 'cloud-sun', `
    cloud-sun cloud-moon cloud-rain cloud-drizzle cloud-hail cloud-snow
    cloud-lightning cloud-wind cloud-fog
    sun sun-rain sun-haze sunrise sunset
    moon moon-rain half-moon full-moon
    solar-eclipse shooting-star constellation comet aurora
    fog wind wind-turbine windsock weather-vane
    lightning thunderstorm heavy-rain
    raindrops rain-gauge umbrella rainbow
    droplet humidity barometer
    thermometer temperature-high temperature-low
    snowflake icicles heatwave uv-index
    tornado hurricane sandstorm
    waves high-tide water-level flood
  `],
  maps: ['Maps', 'map', `
    globe globe-stand globe-pin
    map map-layers map-search map-route
    map-pin-check map-pin-plus map-pin-minus map-pin-x map-pin-heart map-pin-star
    map-pin-search map-pin-home map-pin-user map-pin-clock map-pin-flag
    location location-off location-live location-share locate locate-off
    route route-off route-alt signpost milestone
    turn-left turn-right fork-left fork-right roundabout
  `],

  photography: ['Photography', 'camera', `
    camera camera-plus camera-flash camera-flash-off camera-timer camera-switch camera-off
    camera-burst camera-night camera-macro camera-portrait camera-panorama camera-hdr camera-grid
    camera-instant camera-action camera-underwater camera-bag camera-remote
    camera-lens telephoto-lens tripod ring-light softbox
    aperture webcam exposure-compensation white-balance red-eye
    film-roll photo-album photo-booth contact-sheet
    image image-plus image-ai image-edit image-check image-heart image-download image-upload
    image-broken image-location image-lock image-compare image-collage image-straighten image-resize
    gallery crop background-remove
  `],
  media: ['Media', 'play', `
    play play-circle pause pause-circle stop stop-circle
    record eject screen-record autoplay playback-speed playback-loop-ab
    skip-back skip-forward rewind fast-forward
    seek-back-10 seek-forward-10 frame-previous frame-next
    repeat repeat-one shuffle playlist playlist-add playlist-remove playlist-lock queue-next
    watch-later watch-history
    video video-play video-pause video-ai video-off video-plus video-download video-upload
    video-vertical video-360 video-live
    video-timeline video-trim video-split video-transition video-keyframe video-stabilize
    time-lapse slow-motion
    film film-reel film-strip cinema-seats glasses-3d
    clapperboard subtitles subtitles-off closed-captions audio-description picture-in-picture
  `],
  audio: ['Audio', 'music', `
    music music-note music-ai music-player
    headphones microphone microphone-off microphone-stand speaker smart-speaker
    volume volume-low volume-up volume-down mute equalizer
    stereo surround-sound noise-cancellation audio-jack audio-mixer
    audio-trim audio-fade-in audio-fade-out audio-crossfade
    radio podcast vinyl cassette boombox gramophone
    metronome tuning-fork sheet-music treble-clef
    piano guitar electric-guitar violin harp trumpet saxophone
    drum maracas tambourine angklung gong
    voice-wave voice-ai text-to-speech
  `],

  shopping: ['Shopping', 'shopping-bag', `
    shopping-bag shopping-bag-add shopping-bag-remove shopping-bag-check shopping-bag-favorite shopping-bag-lock
    shopping-basket
    cart cart-add cart-remove cart-check cart-clear cart-share cart-clock
    store store-pin store-online store-closed store-verified store-favorite store-pickup cash-register
    product-search product-compare product-rating size-guide product-variants
    stock-low sold-out price-drop price-alert flash-sale buy-one-get-one
    loyalty-card reward-points
    tag tag-percent price-label
    ticket coupon gift gift-card
    t-shirt hoodie dress trousers sock cap hanger handbag wristwatch perfume
    package package-open package-add package-check package-return package-cancel
    package-track package-lock package-insurance package-weight package-dimensions
    package-delay package-damaged package-exchange shipping-label packing-tape keep-dry this-side-up
    truck truck-fast truck-route hand-truck pallet fragile
    parcel-locker courier delivery-scooter shipping-cost free-shipping loading-dock doorstep-delivery
  `],
  business: ['Business', 'briefcase', `
    briefcase briefcase-plus briefcase-check briefcase-search briefcase-lock
    kanban gantt roadmap timesheet
    strategy target presentation
    handshake contract contract-add contract-search contract-renew contract-end contract-lock stamp
    employee-badge award
    necktie office-chair meeting-room
    job-resume job-interview work-from-home coworking overtime business-trip
    annual-leave resignation job-promotion business-plan price-quote purchase-order
    calculator percent
    receipt receipt-check receipt-cancel receipt-plus receipt-search receipt-refund receipt-percent receipt-clock
    invoice invoice-send invoice-download invoice-overdue invoice-edit invoice-reminder invoice-print invoice-batch
    payroll expense-claim auction
    budget balance-scale
  `],
  finance: ['Finance', 'wallet', `
    wallet wallet-add wallet-remove wallet-send wallet-receive wallet-lock wallet-history wallet-low
    wallets mobile-banking qr-payment cash-on-delivery
    credit-card card-add card-remove card-check card-decline card-lock
    card-virtual card-expiry card-back card-settings card-star card-limit
    payment-link payment-request pay-later installments cashback
    contactless payment-terminal split-payment recurring-payment
    bank bank-transfer bank-statement atm deposit withdraw checkbook
    savings-goal time-deposit joint-account cash-flow crowdfunding donation
    loan mortgage travel-insurance gold-bars dividend pension-fund escrow
    money-counter international-transfer
    investment investment-portfolio stock bond interest-rate
    piggy-bank savings-jar safe
    coins banknote cash-stack money-roll money-bag
    exchange currency-convert
    dollar rupiah euro pound yen rupee ruble won lira franc
    bitcoin ethereum
  `],
  charts: ['Charts', 'chart-bar', `
    chart-bar chart-bar-horizontal chart-bar-stacked chart-bar-grouped
    chart-line chart-line-dashed chart-spline chart-step chart-area chart-area-stacked chart-mixed
    chart-pie chart-donut chart-radar
    chart-scatter chart-bubble chart-heatmap chart-treemap
    chart-range chart-candlestick chart-waterfall chart-funnel
    chart-gauge chart-pyramid chart-histogram chart-box-plot chart-polar
    chart-sankey chart-bullet chart-pareto
    trending-up trending-down
  `],

  devices: ['Devices', 'monitor', `
    monitor monitor-check monitor-play monitor-code monitor-chart monitor-split
    laptop laptop-lock
    pc-tower cpu ram graphics-card
    keyboard mouse printer
    smartphone smartphone-plus smartphone-check smartphone-x smartphone-alert
    tablet smartwatch e-reader drawing-tablet
    projector smart-tv remote-control earbuds
    battery battery-low battery-medium battery-full battery-charging battery-alert battery-empty
    power power-bank plug wireless-charger
    usb-c usb-stick memory-card
    gamepad joystick handheld-console arcade-machine game-cartridge racing-wheel directional-pad
  `],
  security: ['Security', 'shield', `
    shield shield-plus shield-minus shield-check shield-x shield-alert shield-off
    shield-keyhole shield-lock shield-user shield-heart shield-star
    shield-bolt shield-search shield-clock shield-refresh shield-code shield-globe
    lock lock-plus lock-minus lock-check lock-x lock-alert
    lock-clock lock-search lock-reset lock-keyhole lock-open-keyhole unlock
    key key-round key-plus key-x security-key passkey
    password password-show password-hide password-check password-reset
    otp two-factor authenticator recovery-codes
    fingerprint fingerprint-check fingerprint-off face-scan
    incognito firewall security-camera
  `],
  connectivity: ['Connectivity', 'wifi', `
    wifi wifi-low wifi-medium wifi-off
    wifi-lock wifi-check wifi-x wifi-plus wifi-alert wifi-search wifi-router hotspot
    bluetooth bluetooth-connected bluetooth-search bluetooth-off
    signal-bars signal-low signal-medium signal-off mobile-data airplane-mode
    sim-card dual-sim esim
    network network-switch ethernet ethernet-port
    cable usb
    antenna-tower broadcast satellite satellite-dish radar
    nfc cast screen-share
  `],
  developer: ['Developer', 'code', `
    code code-square code-comment code-diff code-hash code-ai indent-code
    terminal terminal-split terminal-play terminal-check terminal-x command
    braces brackets parentheses
    variable function binary regex
    bug bug-check bug-off breakpoint test-check
    browser browser-plus browser-check browser-error browser-lock browser-code browser-search
    browser-minus browser-refresh browser-download browser-tabs
    server server-rack server-check server-error server-plus server-lock server-clock
    git-branch git-branch-plus git-fork git-commit git-merge git-compare
    git-push git-pull git-pull-request git-pull-request-closed git-tag git-revert
    repository pipeline workflow rocket
    api webhook sitemap state-machine
    container modules extension
  `],
  ai: ['AI & tech', 'robot', `
    robot robot-happy robot-sad robot-sleep robot-typing robot-error
    robot-heart robot-wink robot-thinking robot-code robot-off robot-vacuum
    chatbot ai-assistant ai-agent ai-safety ai-memory ai-chip ai-model
    brain neural-network connected-nodes model-routing training-data token embeddings model-tuning decision-tree
    prompt-ai prompt-library prompt-play prompt-plus prompt-history
    summarize-ai translate-ai expand-ai erase-ai write-ai magnifier-ai magic-wand language
    automation circuit-board smart-sensor
    vision hand-tracking vr-headset hologram drone
    qr-code barcode barcode-scan
    scan-barcode scan-qr scan-line scan-check scan-eye scan-object scan-text
    scan-card scan-document scan-search scan-target scan-heart
  `],
  design: ['Design', 'pen-tool', `
    pen-tool vector brush scissors cursor
    palette color-swatch eyedropper paint-bucket
    gradient contrast blend opacity
    shapes polygon corner-radius sticker
    frame artboard component
    transform flip-horizontal flip-vertical
    typography text-box text-bold text-italic text-underline text-strikethrough
    text-case text-size text-line-height text-justify text-ai text-increase text-decrease
    text-superscript text-subscript text-highlight text-spacing text-indent text-outdent
    text-wrap text-columns text-drop-cap text-clear paragraph-mark page-break line-dashed
    align-left align-center align-right
    align-objects-left align-objects-center align-objects-right
    align-objects-top align-objects-middle align-objects-bottom
    distribute-vertical distribute-horizontal
    layout-columns layout-rows layout-sidebar layout-header layout-dashboard
    layout-masonry layout-feed layout-split
  `],

  transport: ['Transport', 'car', `
    car car-key car-battery
    taxi pickup-truck camper-trailer
    bus bus-stop
    motorcycle motorcycle-helmet scooter bicycle
    tractor forklift
    train train-ticket tram railway-track cable-car
    plane plane-takeoff plane-landing helicopter hot-air-balloon parachute
    boarding-pass passport suitcase suitcase-check luggage-tag
    airport-tower departure-board baggage-claim
    ship ferry sailboat speedboat kayak submarine anchor life-buoy
    steering-wheel speedometer seat seat-belt tire engine
    fuel fuel-can charging-station
    parking parking-off parking-meter
    road road-tunnel road-curve road-sign suspension-bridge
    traffic-light traffic-cone traffic-barrier
    railway-crossing highway toll-booth
  `],
  food: ['Food & drink', 'coffee', `
    coffee teapot tea-bag drink milk bubble-tea water-bottle soda-can coconut-water es-cendol
    utensils chef-hat cooking-pot
    egg-carton serving-dish lunch-box frying-pan kitchen-knife cutting-board rolling-pin
    whisk spatula ladle grater salt-shaker soy-sauce corkscrew
    bread cheese fried-egg croissant pretzel waffle pancakes
    pizza burger french-fries taco hot-dog popcorn
    rice-bowl noodles dumpling sushi
    ketupat nasi-tumpeng satay lemper kue-lapis kue-pukis
    drumstick steak
    apple pear peach banana grapes cherries strawberry
    watermelon pineapple lemon orange-slice avocado dragon-fruit durian mangosteen
    carrot corn broccoli tomato bell-pepper chili-pepper garlic eggplant onion pumpkin peanut
    cake cupcake doughnut cookie chocolate ice-cream honey-jar ice-pop wrapped-candy lollipop
  `],
  education: ['Education', 'graduation-cap', `
    graduation-cap diploma ribbon-scroll
    school school-bell school-bus school-desk school-locker school-uniform
    student-id class-schedule chalkboard backpack
    teacher online-class
    book book-open book-audio book-search book-bookmark book-club notebook library-books dictionary
    letter-blocks flashcards spell-check exam report-card answer-sheet learning-path
    pencil pencil-cup pencil-case pencil-sharpener
    fountain-pen quill highlighter eraser glue sticky-note stapler adhesive-tape binder-clip
    ruler set-square protractor drawing-compass coordinate-plane right-angle triangular-prism
    abacus square-root pi division venn-diagram
    infinity not-equal approximately-equal summation integral fraction
    science-fair microscope safety-goggles
    test-tube test-tube-rack flask chemistry-beaker pipette
    atom molecule dna magnet light-bulb pendulum
    planet telescope observatory
  `],
  health: ['Health', 'heartbeat', `
    heartbeat pulse pulse-monitor pulse-oximeter
    heart-rate-watch blood-pressure-monitor glucose-meter defibrillator
    hospital hospital-bed hospital-sign
    medical-cross medical-shield medical-pin medical-folder medical-record medical-thermometer
    medical-calendar telemedicine doctor medical-coat medical-id medical-bracelet surgical-lamp
    ambulance emergency-siren first-aid stretcher
    nurse-cap stethoscope syringe bandage cotton-swab
    blood-drop blood-bag blood-test iv-drip
    pharmacy prescription medicine-bottle
    pill pill-box tablet-pill blister-pack
    saline-spray inhaler oxygen-tank
    lungs virus face-mask kidney stomach
    bone x-ray crutch wheelchair wheelchair-electric ramp white-cane walking-frame prosthetic-leg
    tooth toothbrush dental-floss dental-braces dental-mirror
    accessibility braille
    ear ear-off hearing-aid hearing-loop glasses eye-chart low-vision
    weighing-scale awareness-ribbon
  `],
  property: ['Home & living', 'building', `
    building apartment skyscraper townhouse cottage hotel
    castle church mosque lighthouse
    factory warehouse barn garage
    construction-crane floor-plan for-sale
    gate fence
    door door-closed doorbell window
    stairs elevator
    sofa armchair stool desk bed wardrobe dresser
    dining-table rocking-chair bunk-bed crib hammock coat-rack shoe-rack curtains fireplace
    floor-lamp table-lamp pendant-light wall-outlet light-switch
    fan ceiling-fan air-conditioner radiator
    refrigerator cooktop oven microwave toaster blender rice-cooker water-dispenser dishwasher
    washing-machine bathtub shower toilet toilet-paper sink mirror
    clothes-iron hair-dryer broom dustpan mop soap-bar laundry-basket clothespin
    ladder hammer wrench screwdriver pliers hand-saw drill tape-measure paint-roller toolbox
  `],
  sports: ['Sports', 'football', `
    football soccer-field goal american-football goalkeeper-gloves rugby-posts
    basketball basketball-hoop volleyball
    baseball baseball-bat cricket-bat
    tennis-ball tennis-racket table-tennis shuttlecock badminton-racket
    golf archery bowling billiards
    running running-shoe racetrack finish-flag
    swimming swim-goggles surfboard diving-mask swim-fins
    boxing-glove boxing-ring fencing-mask martial-arts-uniform punching-bag
    dumbbell barbell kettlebell weight-plate gym-bench jump-rope yoga-mat treadmill exercise-bike
    skateboard skis hockey-stick ice-skate roller-skate climbing-carabiner
    stadium scoreboard whistle podium trophy medal
    chessboard chess-king chess-queen chess-bishop chess-knight chess-rook chess-pawn
    dice dice-d20 domino playing-card playing-cards poker-chip
    sword swords potion treasure-chest gem crosshair ghost health-bar
  `],
  nature: ['Nature', 'leaf', `
    tree pine-tree palm-tree tree-stump tree-rings tree-root bonsai bamboo forest
    wood-log mangrove
    leaf sprout acorn clover grass wheat monstera fern maple-leaf pine-cone
    flower tulip lotus cactus mushroom
    sunflower rose-bud orchid hibiscus rafflesia dandelion
    mountain hills volcano island
    rice-terraces pond oasis sand-dunes cave canyon glacier iceberg geode
    river waterfall coral shell
    campfire tent camp-lantern trail-marker binoculars recycle compost
  `],
  animals: ['Animals', 'paw-print', `
    cat dog guide-dog rabbit paw-print
    bear panda fox
    elephant lion tiger zebra giraffe rhinoceros hippopotamus
    gorilla orangutan monkey koala kangaroo sloth hedgehog squirrel deer
    camel horse cow sheep goat pig
    bird owl penguin feather bat
    rooster duck swan flamingo parrot peacock hornbill eagle
    butterfly bee ladybug dragonfly snail
    frog turtle fish whale jellyfish octopus shrimp crab starfish
    crocodile chameleon snake seahorse dolphin
  `],
};
