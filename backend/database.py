import sqlite3
from pathlib import Path
from typing import Optional

DB_PATH = Path(__file__).resolve().parent / "watches.db"

# Demo catalog seeded on first launch.
# First 6 items reflect the showcase lineup and display prices from the reference design;
# additional items ensure all categories and under-₹5,000 chatbot queries work smoothly.
SEED_WATCHES = [
    (
        "Tissot PRX Powermatic 80",
        "Luxury Watches",
        68500.0,
        "Integrated stainless-steel bracelet with a textured navy waffle dial and automatic movement. Versatile enough for boardrooms, weddings, and elevated everyday wear.",
        "images/tissot-prx.jpg",
    ),
    (
        "Titan Chronograph",
        "Men's Watches",
        14995.0,
        "Emerald green sunburst dial framed by a warm gold-tone bezel and dark leather strap. Built with multi-function chronograph subdials for formal and semi-formal occasions.",
        "images/titan-chronograph.jpg",
    ),
    (
        "Seiko 5 Sports Automatic",
        "Sports Watches",
        28990.0,
        "Rugged automatic diver-inspired timepiece featuring a rotating black bezel, luminous baton markers, day-date display, and brushed steel bracelet.",
        "images/seiko-5-sports.jpg",
    ),
    (
        "Fossil Minimalist",
        "Women's Watches",
        9995.0,
        "Slim rose-gold case paired with a clean blush-ivory dial and soft leather strap. An understated choice for daily office attire or thoughtful gifting.",
        "images/fossil-minimalist.jpg",
    ),
    (
        "Casio G-Shock",
        "Sports Watches",
        11995.0,
        "Shock-resistant matte black resin build with analog-digital timekeeping, stopwatch, countdown timer, and rugged outdoor durability.",
        "images/casio-gshock.jpg",
    ),
    (
        "Daniel Wellington Classic",
        "Women's Watches",
        17999.0,
        "Minimalist eggshell-white dial accented by thin gold hands and a supple black leather strap. Timeless Scandinavian styling suited for formal gifting.",
        "images/dw-classic.jpg",
    ),
    (
        "Citizen Tsuyosa Automatic",
        "Luxury Watches",
        39900.0,
        "Brushed integrated-lug case housing an automatic movement with a vibrant ice-blue sunray dial and magnified date window.",
        "images/citizen-tsuyosa.jpg",
    ),
    (
        "Titan Karishma Classic",
        "Men's Watches",
        3495.0,
        "Budget-friendly office wear watch with a champagne dial, gold-tone hour markers, and stitched dark brown strap. Classic analog reliability under ₹5,000.",
        "images/titan-karishma.jpg",
    ),
    (
        "Sonata Elegance Gold",
        "Women's Watches",
        2495.0,
        "Refined petite analog dial paired with a gold-tone mesh bracelet. A popular affordable gift option under ₹5,000 for festive and birthday occasions.",
        "images/sonata-elegance.jpg",
    ),
    (
        "Amazfit Active AMOLED",
        "Smart Watches",
        4799.0,
        "Vibrant curved AMOLED display with heart-rate tracking, step counter, sleep insights, and call notifications in a lightweight aluminum frame under ₹5,000.",
        "images/amazfit-active.jpg",
    ),
    (
        "Fastrack Limitless Pulse",
        "Smart Watches",
        2995.0,
        "Everyday fitness smartwatch featuring bold digital readouts, multi-sport tracking modes, Bluetooth alerts, and a sweat-resistant silicone strap.",
        "images/fastrack-pulse.jpg",
    ),
    (
        "Royal Leather Watch Box",
        "Accessories",
        1995.0,
        "Six-slot matte black faux-leather collector case lined with soft velvet cushions and a clear glass display lid to protect automatic and quartz pieces.",
        "images/watch-box.jpg",
    ),
]


def get_connection() -> sqlite3.Connection:
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    return conn


def init_db() -> None:
    conn = get_connection()
    try:
        conn.execute(
            """
            CREATE TABLE IF NOT EXISTS watches (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                name TEXT NOT NULL,
                category TEXT NOT NULL,
                price REAL NOT NULL,
                description TEXT NOT NULL,
                image TEXT NOT NULL
            )
            """
        )
        count = conn.execute("SELECT COUNT(*) FROM watches").fetchone()[0]
        if count == 0:
            conn.executemany(
                """
                INSERT INTO watches (name, category, price, description, image)
                VALUES (?, ?, ?, ?, ?)
                """,
                SEED_WATCHES,
            )
        conn.commit()
    finally:
        conn.close()


def get_all_watches(
    category: Optional[str] = None,
    search: Optional[str] = None,
    max_price: Optional[float] = None,
) -> list[dict]:
    query = "SELECT id, name, category, price, description, image FROM watches WHERE 1=1"
    params: list = []

    if category and category.lower() != "all":
        query += " AND LOWER(category) = LOWER(?)"
        params.append(category.strip())

    if search:
        like_term = f"%{search.strip()}%"
        query += " AND (LOWER(name) LIKE LOWER(?) OR LOWER(description) LIKE LOWER(?) OR LOWER(category) LIKE LOWER(?))"
        params.extend([like_term, like_term, like_term])

    if max_price is not None:
        query += " AND price <= ?"
        params.append(max_price)

    query += " ORDER BY id ASC"

    conn = get_connection()
    try:
        rows = conn.execute(query, params).fetchall()
        return [dict(row) for row in rows]
    finally:
        conn.close()


def get_watch_by_id(watch_id: int) -> Optional[dict]:
    conn = get_connection()
    try:
        row = conn.execute(
            "SELECT id, name, category, price, description, image FROM watches WHERE id = ?",
            (watch_id,),
        ).fetchone()
        return dict(row) if row else None
    finally:
        conn.close()