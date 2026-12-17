export default function SiteHeader() {
    return(
        <header className="flex items-center justify-between px-6 py-4">
            <a href="/" className="flex items-center gap-2 text-xl font-semibold text-stone-800">
                <span aria-hidden>*</span>
                <span>morrow</span>
            </a>

            <p className="text-sm text-stone-600">A little hello goes a long way</p>
        </header>
    )
}