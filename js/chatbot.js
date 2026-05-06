/* ── Queen Sweets Chatbot Widget ───────────────────────────────────────────── */

(function () {
  'use strict';

  // ── Conversation Flows ──────────────────────────────────────────────────────

  var FLOWS = {
    welcome: {
      message: 'Hi there — welcome to Queen Sweets.\nWe make traditional Bengali sweets, handcrafted fresh in Melbourne.\n\nHow can I help you today?',
      replies: [
        { label: 'Shop Sweets',      next: 'productDiscovery' },
        { label: 'Find a Gift',      next: 'giftRecommendation' },
        { label: "What's Popular?",  next: 'bestsellers' },
        { label: 'Delivery Info',    next: 'delivery' },
        { label: 'Talk to Someone',  next: 'escalate' }
      ]
    },

    productDiscovery: {
      message: 'We have four signature sweets, each made fresh in small batches:\n\n• Rosogolla — soft, syrup-soaked, light\n• Chomchom — richer, coconut-rolled\n• Sandesh — delicate and refined\n• Mishti Doi — creamy sweet yogurt\n\nWould you like to know more about any of these?',
      replies: [
        { label: 'Tell me about Rosogolla', next: 'rosogolla' },
        { label: 'Tell me about Sandesh',   next: 'sandesh' },
        { label: 'Help me choose',          next: 'helpChoose' },
        { label: 'See Gift Boxes',          next: 'giftRecommendation' }
      ]
    },

    rosogolla: {
      message: 'Rosogolla is our most classic sweet — soft, spongy cottage cheese dumplings soaked in a light cardamom syrup. Gentle on the palate and a wonderful introduction to Bengali sweets.',
      replies: [
        { label: 'Add to Cart',    action: 'addToCart', product: 'rosogolla', name: 'Rosogolla', price: 18, symbol: '◎' },
        { label: 'See all sweets', next: 'productDiscovery' },
        { label: 'Find a Gift',    next: 'giftRecommendation' }
      ]
    },

    chomchom: {
      message: 'Chomchom is our richest sweet — a dense cottage cheese confection rolled in desiccated coconut with a soft centre. If you like something indulgent, this is your pick.',
      replies: [
        { label: 'Add to Cart',    action: 'addToCart', product: 'chomchom', name: 'Chomchom', price: 20, symbol: '◉' },
        { label: 'See all sweets', next: 'productDiscovery' },
        { label: 'Find a Gift',    next: 'giftRecommendation' }
      ]
    },

    sandesh: {
      message: 'Sandesh is one of Bengal\'s most refined sweets — made from fresh chenna with a delicate flavour. Our Sandesh comes in rose, saffron, and classic varieties. Lighter and beautifully presented.',
      replies: [
        { label: 'Add to Cart',    action: 'addToCart', product: 'sandesh', name: 'Sandesh', price: 22, symbol: '◈' },
        { label: 'See all sweets', next: 'productDiscovery' },
        { label: 'Find a Gift',    next: 'giftRecommendation' }
      ]
    },

    mishtiDoi: {
      message: 'Mishti Doi is Bengali-style sweet yogurt, slow-set in terracotta cups. Creamy, gently sweetened, and unlike anything you\'ll find elsewhere. A quiet favourite.',
      replies: [
        { label: 'Add to Cart',    action: 'addToCart', product: 'mishti-doi', name: 'Mishti Doi', price: 16, symbol: '◑' },
        { label: 'See all sweets', next: 'productDiscovery' },
        { label: 'Find a Gift',    next: 'giftRecommendation' }
      ]
    },

    helpChoose: {
      message: 'Happy to help. Are you ordering for yourself, or is this for someone else?',
      replies: [
        { label: 'Just for me', next: 'forMyself' },
        { label: "It's a gift", next: 'giftRecommendation' }
      ]
    },

    forMyself: {
      message: 'If you\'re new to Bengali sweets, Rosogolla is a wonderful place to start — soft, light, and not overly sweet. If you prefer something richer, Chomchom is our most indulgent option.',
      replies: [
        { label: 'Try Rosogolla',   next: 'rosogolla' },
        { label: 'Try Chomchom',    next: 'chomchom' },
        { label: 'Browse all',      action: 'navigate', url: 'collection.html' }
      ]
    },

    bestsellers: {
      message: 'Our customers keep coming back for:\n\n1. Rosogolla — the classic\n2. Chomchom — the crowd favourite\n3. Heritage Gift Box — our most gifted item\n\nAny of these catch your eye?',
      replies: [
        { label: 'Tell me about Rosogolla', next: 'rosogolla' },
        { label: 'Tell me about Chomchom',  next: 'chomchom' },
        { label: 'View Heritage Box',       next: 'heritageBox' }
      ]
    },

    giftRecommendation: {
      message: 'Our gift boxes are made exactly for this — beautifully presented, ready to give, and filled with our finest sweets.\n\nWe have three tiers:\n• Classic Box — a lovely starter selection\n• Heritage Box — our most popular gift\n• Royal Collection — the premium choice\n\nWhich feels right for your occasion?',
      replies: [
        { label: 'Classic Box',      next: 'classicBox' },
        { label: 'Heritage Box',     next: 'heritageBox' },
        { label: 'Royal Collection', next: 'royalCollection' },
        { label: 'Help me decide',   next: 'giftDecide' }
      ]
    },

    giftDecide: {
      message: 'Of course — is this for a close friend, a special occasion, or something more formal?',
      replies: [
        { label: 'Casual / close friend', next: 'heritageBox' },
        { label: 'Special occasion',      next: 'royalCollection' },
        { label: 'Corporate or formal',   next: 'corporate' }
      ]
    },

    classicBox: {
      message: 'The Classic Box is a beautiful entry point — a curated selection of two of our most loved sweets, presented in our signature cream packaging with a blush ribbon. Perfect for a casual gift or a sweet introduction.',
      replies: [
        { label: 'View Gift Boxes',  action: 'navigate', url: 'gifts.html' },
        { label: 'See other boxes',  next: 'giftRecommendation' }
      ]
    },

    heritageBox: {
      message: 'The Heritage Box is our most popular gift — four varieties of our finest sweets in elegant signature packaging. The perfect balance of variety and thoughtfulness for almost any occasion.',
      replies: [
        { label: 'View Gift Boxes',  action: 'navigate', url: 'gifts.html' },
        { label: 'See other boxes',  next: 'giftRecommendation' }
      ]
    },

    royalCollection: {
      message: 'The Royal Collection is our finest offering — six varieties presented in a premium gift trunk. It makes a lasting impression and is ideal for milestone celebrations or formal gifting.',
      replies: [
        { label: 'View Gift Boxes',  action: 'navigate', url: 'gifts.html' },
        { label: 'See other boxes',  next: 'giftRecommendation' }
      ]
    },

    corporate: {
      message: 'For corporate or bulk gifting, we\'d recommend reaching out to our team directly — they can assist with quantities, custom messaging, and presentation.\n\nEmail us at hello@queensweets.com.au',
      replies: [
        { label: 'See gift boxes anyway', next: 'giftRecommendation' },
        { label: 'Back to start',         next: 'welcome' }
      ]
    },

    delivery: {
      message: 'We deliver across Australia. Complimentary delivery is available on orders over AU$80.\n\nFor specific timeframes or urgent enquiries, please reach us at hello@queensweets.com.au',
      replies: [
        { label: 'Shop now',      action: 'navigate', url: 'collection.html' },
        { label: 'Back to start', next: 'welcome' }
      ]
    },

    fresh: {
      message: 'Everything is made fresh in small batches in our Melbourne kitchen. We never freeze or use artificial preservatives — what you receive is made to order.',
      replies: [
        { label: 'Shop now',      action: 'navigate', url: 'collection.html' },
        { label: 'Back to start', next: 'welcome' }
      ]
    },

    giftMessage: {
      message: 'Yes — a personalised message card can be included with every gift box. You\'ll find the option at checkout.',
      replies: [
        { label: 'View Gift Boxes', action: 'navigate', url: 'gifts.html' },
        { label: 'Back to start',   next: 'welcome' }
      ]
    },

    escalate: {
      message: 'Of course — our team is happy to help directly.\n\nYou can reach us at:\nhello@queensweets.com.au\n\nWe\'ll get back to you as soon as possible.',
      replies: [
        { label: 'Back to start', next: 'welcome' }
      ]
    },

    fallback: {
      message: 'I want to make sure I give you the right answer — could you tell me a little more about what you\'re looking for?\n\nOr feel free to reach us at hello@queensweets.com.au',
      replies: [
        { label: 'Browse products', next: 'productDiscovery' },
        { label: 'Find a gift',     next: 'giftRecommendation' },
        { label: 'Contact support', next: 'escalate' }
      ]
    },

    leadCapture: {
      message: 'Before you go — would you like us to send you updates on new arrivals and seasonal specials?',
      replies: [
        { label: 'Yes, sign me up', action: 'startLead' },
        { label: 'No thanks',       next: 'bye' }
      ]
    },

    bye: {
      message: 'No problem at all — thanks for stopping by Queen Sweets. We hope to see you again soon.',
      replies: [
        { label: 'Back to start', next: 'welcome' }
      ]
    }
  };

  // ── Keyword Intent Map ──────────────────────────────────────────────────────

  var KEYWORDS = [
    { words: ['gift', 'gifts', 'birthday', 'occasion', 'present', 'send', 'giving', 'someone special', 'surprise'], flow: 'giftRecommendation' },
    { words: ['rosogolla', 'rasgulla', 'roshogolla', 'roshogulla'],  flow: 'rosogolla' },
    { words: ['chomchom', 'chom chom'],                               flow: 'chomchom' },
    { words: ['sandesh', 'sondesh'],                                  flow: 'sandesh' },
    { words: ['mishti doi', 'mishti', 'yogurt', 'doi'],              flow: 'mishtiDoi' },
    { words: ['popular', 'bestseller', 'best seller', 'recommend', 'favourite', 'favorite', 'most loved'], flow: 'bestsellers' },
    { words: ['deliver', 'delivery', 'shipping', 'ship', 'postage'], flow: 'delivery' },
    { words: ['fresh', 'preservative', 'artificial', 'natural'],     flow: 'fresh' },
    { words: ['message', 'card', 'note', 'personalised', 'personalized'], flow: 'giftMessage' },
    { words: ['classic box', 'small box', 'classic'],                flow: 'classicBox' },
    { words: ['heritage box', 'heritage'],                           flow: 'heritageBox' },
    { words: ['royal', 'premium box', 'royal collection'],           flow: 'royalCollection' },
    { words: ['corporate', 'bulk', 'event', 'events', 'wholesale'],  flow: 'corporate' },
    { words: ['hi', 'hello', 'hey', 'start', 'hiya'],               flow: 'welcome' },
    { words: ['speak', 'human', 'person', 'team', 'support', 'contact', 'email'], flow: 'escalate' },
    { words: ['choose', 'unsure', "don't know", 'not sure', 'help me', 'suggest', 'which one'], flow: 'helpChoose' },
    { words: ['shop', 'buy', 'order', 'products', 'collection', 'sweets', 'what do you sell'], flow: 'productDiscovery' }
  ];

  // ── State ───────────────────────────────────────────────────────────────────

  var isOpen          = false;
  var messageCount    = 0;
  var leadStep        = null;
  var leadName        = '';
  var leadShown       = false;

  // ── Build DOM ───────────────────────────────────────────────────────────────

  function buildWidget() {
    var launcher = document.createElement('button');
    launcher.className  = 'qs-chat-launcher';
    launcher.id         = 'qs-chat-launcher';
    launcher.setAttribute('aria-label', 'Chat with us');
    launcher.innerHTML  =
      '<svg viewBox="0 0 24 24"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>' +
      '<span class="qs-unread-dot" id="qs-unread-dot"></span>';
    launcher.addEventListener('click', toggleChat);

    var win = document.createElement('div');
    win.className = 'qs-chat-window';
    win.id        = 'qs-chat-window';
    win.innerHTML =
      '<div class="qs-chat-header">' +
        '<div class="qs-chat-header-info">' +
          '<div class="qs-chat-avatar">QS</div>' +
          '<div>' +
            '<span class="qs-chat-header-name">Queen Sweets</span>' +
            '<span class="qs-chat-header-status">Typically replies instantly</span>' +
          '</div>' +
        '</div>' +
        '<button class="qs-chat-close" id="qs-chat-close" aria-label="Close chat">' +
          '<svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" fill="none" stroke-width="2"><path d="M18 6 6 18M6 6l12 12"/></svg>' +
        '</button>' +
      '</div>' +
      '<div class="qs-chat-messages" id="qs-chat-messages"></div>' +
      '<div class="qs-quick-replies" id="qs-quick-replies"></div>' +
      '<div class="qs-chat-input-row">' +
        '<input type="text" class="qs-chat-input" id="qs-chat-input" placeholder="Type a message…" autocomplete="off" />' +
        '<button class="qs-chat-send" id="qs-chat-send" aria-label="Send">' +
          '<svg viewBox="0 0 24 24"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>' +
        '</button>' +
      '</div>';

    document.body.appendChild(launcher);
    document.body.appendChild(win);

    document.getElementById('qs-chat-close').addEventListener('click', toggleChat);
    document.getElementById('qs-chat-send').addEventListener('click', handleTextInput);
    document.getElementById('qs-chat-input').addEventListener('keydown', function (e) {
      if (e.key === 'Enter') handleTextInput();
    });
  }

  // ── Toggle open/close ───────────────────────────────────────────────────────

  function toggleChat() {
    isOpen = !isOpen;
    var win = document.getElementById('qs-chat-window');
    var dot = document.getElementById('qs-unread-dot');
    win.classList.toggle('open', isOpen);
    if (dot) dot.style.display = 'none';
    if (isOpen && messageCount === 0) {
      setTimeout(function () { showFlow('welcome'); }, 350);
    }
  }

  // ── Render helpers ──────────────────────────────────────────────────────────

  function addMessage(text, sender) {
    var container = document.getElementById('qs-chat-messages');
    var wrap   = document.createElement('div');
    wrap.className = 'qs-message ' + sender;
    var bubble = document.createElement('div');
    bubble.className  = 'qs-message-bubble';
    bubble.textContent = text;
    wrap.appendChild(bubble);
    container.appendChild(wrap);
    scrollBottom();
    messageCount++;
  }

  function showTyping() {
    var container = document.getElementById('qs-chat-messages');
    var wrap  = document.createElement('div');
    wrap.className = 'qs-message bot qs-typing-wrapper';
    wrap.id = 'qs-typing-indicator';
    wrap.innerHTML = '<div class="qs-typing"><span></span><span></span><span></span></div>';
    container.appendChild(wrap);
    scrollBottom();
  }

  function hideTyping() {
    var t = document.getElementById('qs-typing-indicator');
    if (t) t.remove();
  }

  function setQuickReplies(replies) {
    var qr = document.getElementById('qs-quick-replies');
    qr.innerHTML = '';
    if (!replies || !replies.length) return;
    replies.forEach(function (reply) {
      var btn = document.createElement('button');
      btn.className   = 'qs-qr-btn';
      btn.textContent = reply.label;
      btn.addEventListener('click', function () { handleQuickReply(reply); });
      qr.appendChild(btn);
    });
    scrollBottom();
  }

  function scrollBottom() {
    var c = document.getElementById('qs-chat-messages');
    if (c) c.scrollTop = c.scrollHeight;
  }

  // ── Flow engine ─────────────────────────────────────────────────────────────

  function showFlow(key) {
    var flow = FLOWS[key] || FLOWS['fallback'];
    setQuickReplies([]);
    showTyping();
    setTimeout(function () {
      hideTyping();
      addMessage(flow.message, 'bot');
      if (flow.replies && flow.replies.length) {
        setQuickReplies(flow.replies);
      }
    }, 650 + Math.floor(Math.random() * 350));
  }

  function handleQuickReply(reply) {
    setQuickReplies([]);
    addMessage(reply.label, 'user');

    if (reply.action === 'navigate') {
      setTimeout(function () { window.location.href = reply.url; }, 350);
      return;
    }

    if (reply.action === 'addToCart') {
      if (typeof window.addToCart === 'function') {
        window.addToCart(reply.product, reply.name, reply.price, reply.symbol || '◉');
      }
      showTyping();
      setTimeout(function () {
        hideTyping();
        addMessage(reply.name + ' has been added to your cart. Would you like to keep shopping or find a gift?', 'bot');
        setQuickReplies([
          { label: 'Keep shopping',  next: 'productDiscovery' },
          { label: 'Find a gift',    next: 'giftRecommendation' },
          { label: 'Back to start',  next: 'welcome' }
        ]);
      }, 650);
      return;
    }

    if (reply.action === 'startLead') {
      leadStep = 'name';
      showTyping();
      setTimeout(function () {
        hideTyping();
        addMessage("Lovely — what's your name?", 'bot');
      }, 650);
      return;
    }

    if (reply.next) {
      showFlow(reply.next);
    }
  }

  // ── Free-text input ─────────────────────────────────────────────────────────

  function handleTextInput() {
    var input = document.getElementById('qs-chat-input');
    var text  = (input.value || '').trim();
    if (!text) return;
    input.value = '';
    setQuickReplies([]);
    addMessage(text, 'user');

    // Lead capture flow
    if (leadStep === 'name') {
      leadName = text;
      leadStep = 'email';
      showTyping();
      setTimeout(function () {
        hideTyping();
        addMessage('Nice to meet you, ' + leadName + '. What\'s your email address?', 'bot');
      }, 650);
      return;
    }

    if (leadStep === 'email') {
      leadStep = null;
      showTyping();
      setTimeout(function () {
        hideTyping();
        addMessage('You\'re all set, ' + leadName + '. Welcome to the Queen Sweets community — we\'ll be in touch soon.\n\nIs there anything else I can help you with today?', 'bot');
        setQuickReplies([
          { label: 'Shop now',       action: 'navigate', url: 'collection.html' },
          { label: 'Find a gift',    next: 'giftRecommendation' },
          { label: "That's all",     next: 'bye' }
        ]);
      }, 650);
      return;
    }

    // Keyword matching
    var lower = text.toLowerCase();
    for (var i = 0; i < KEYWORDS.length; i++) {
      var entry = KEYWORDS[i];
      for (var j = 0; j < entry.words.length; j++) {
        if (lower.indexOf(entry.words[j]) !== -1) {
          showFlow(entry.flow);
          return;
        }
      }
    }

    showFlow('fallback');
  }

  // ── Init ────────────────────────────────────────────────────────────────────

  function init() {
    buildWidget();
    // Pulse unread dot after 3s to invite engagement
    setTimeout(function () {
      var dot = document.getElementById('qs-unread-dot');
      if (dot && !isOpen) dot.style.display = 'block';
    }, 3000);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

}());
