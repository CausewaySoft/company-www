"""Three-phone plate: camera (left), dashboard (centre, front), review (right).
Usage: compose.py camera.jpg dashboard.jpg review.jpg out.png
Screens come from the BasketOwl repo: website/public/screens/en
"""
import sys
from PIL import Image, ImageDraw, ImageFilter

W, H = 1920, 1440
BG = (17, 19, 21)          # #111315, a touch below the site's #17191b surface
TEAL = (45, 212, 191)      # app accent
FRAME = (12, 13, 14)
BEZEL_EDGE = (78, 84, 88)


def background():
    bg = Image.new('RGB', (W, H), BG)
    glow = Image.new('L', (W, H), 0)
    d = ImageDraw.Draw(glow)
    d.ellipse((W / 2 - 880, H / 2 - 600, W / 2 + 880, H / 2 + 640), fill=255)
    glow = glow.filter(ImageFilter.GaussianBlur(220))
    teal = Image.new('RGB', (W, H), (28, 138, 124))
    bg = Image.composite(teal, bg, glow)
    # soft vignette
    vig = Image.new('L', (W, H), 0)
    ImageDraw.Draw(vig).rectangle((0, 0, W, H), outline=255, width=120)
    vig = vig.filter(ImageFilter.GaussianBlur(200))
    bg = Image.composite(Image.new('RGB', (W, H), (8, 9, 10)), bg, vig)
    return bg


def phone(screen_path, width):
    shot = Image.open(screen_path).convert('RGB')
    sw = width - 2 * int(width * 0.045)
    sh = round(shot.height * sw / shot.width)
    shot = shot.resize((sw, sh), Image.LANCZOS)
    pad = (width - sw) // 2
    ph = sh + 2 * pad
    r_out = int(width * 0.17)
    r_in = r_out - pad
    body = Image.new('RGBA', (width, ph), (0, 0, 0, 0))
    d = ImageDraw.Draw(body)
    d.rounded_rectangle((0, 0, width - 1, ph - 1), r_out, fill=FRAME + (255,), outline=BEZEL_EDGE + (255,), width=3)
    mask = Image.new('L', (sw, sh), 0)
    ImageDraw.Draw(mask).rounded_rectangle((0, 0, sw - 1, sh - 1), r_in, fill=255)
    body.paste(shot, (pad, pad), mask)
    return body


def shadow(img, blur=40, alpha=170):
    a = img.split()[3].point(lambda v: alpha if v else 0)
    sh = Image.new('RGBA', (img.width + 4 * blur, img.height + 4 * blur), (0, 0, 0, 0))
    black = Image.new('RGBA', img.size, (0, 0, 0, 255))
    sh.paste(black, (2 * blur, 2 * blur), a)
    return sh.filter(ImageFilter.GaussianBlur(blur))


def place(canvas, img, x, y):
    s = shadow(img)
    canvas.alpha_composite(s, (x - 80, y - 80 + 30))
    canvas.alpha_composite(img, (x, y))


def main():
    camera, dash, review, out = sys.argv[1:5]
    canvas = background().convert('RGBA')
    side_w, mid_w = 545, 632
    left = phone(camera, side_w)
    right = phone(review, side_w)
    mid = phone(dash, mid_w)
    side_x = 136  # wide enough that the paper receipt and "Check receipt" stay clear of the centre phone
    side_y = (H - left.height) // 2 + 20
    place(canvas, left, side_x, side_y)
    place(canvas, right, W - side_x - side_w, side_y)
    place(canvas, mid, (W - mid_w) // 2, (H - mid.height) // 2)
    canvas.convert('RGB').save(out, optimize=True)


main()
