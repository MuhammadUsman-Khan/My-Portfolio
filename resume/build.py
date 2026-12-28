"""Turns resume.html into a PDF: python build.py <output.pdf> [phone number]

Leave the phone number out for the copy that goes on the website.
"""
import asyncio
import pathlib
import sys

from playwright.async_api import async_playwright


async def main(out, phone=None):
    html = (pathlib.Path(__file__).parent / "resume.html").read_text(encoding="utf8")
    html = html.replace("<!--PHONE-->", f"<span>{phone}</span>" if phone else "")
    async with async_playwright() as p:
        browser = await p.chromium.launch(channel="msedge")
        page = await browser.new_page()
        await page.set_content(html, wait_until="networkidle")
        await page.evaluate("document.fonts.ready")
        await page.pdf(path=out, prefer_css_page_size=True, print_background=True, tagged=True)
        await browser.close()


asyncio.run(main(*sys.argv[1:]))
