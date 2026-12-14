"use client"

import { Popover, PopoverPanel, Transition } from "@headlessui/react"
import { ArrowRightMini, XMark } from "@medusajs/icons"
import { clx, useToggleState } from "@medusajs/ui"
import { Fragment } from "react"

import LocalizedClientLink from "@modules/common/components/localized-client-link"
import CountrySelect from "../country-select"
import LanguageSelect from "../language-select"
import { HttpTypes } from "@medusajs/types"
import { Locale } from "@lib/data/locales"

const sideMenuItems = [
  { label: "Accueil", href: "/", testId: "home-link" },
  { label: "Tous les produits", href: "/store", testId: "store-link" },
  { label: "Les indispensables", href: "/collections/indispensables", testId: "essentials-link" },
  { label: "Mon compte", href: "/account", testId: "account-link" },
  { label: "Mon panier", href: "/cart", testId: "cart-link" },
]

type SideMenuProps = {
  regions: HttpTypes.StoreRegion[] | null
  locales: Locale[] | null
  currentLocale: string | null
}

const SideMenu = ({ regions, locales, currentLocale }: SideMenuProps) => {
  const countryToggleState = useToggleState()
  const languageToggleState = useToggleState()

  return (
    <Popover className="flex h-full">
      {({ open, close }) => (
        <>
          <Popover.Button
            data-testid="nav-menu-button"
            className="flex items-center gap-2 text-sm font-semibold text-[#4d4038] focus:outline-none"
            aria-label="Ouvrir le menu"
          >
            <span className="flex flex-col gap-1" aria-hidden="true">
              <span className="h-0.5 w-5 bg-current" />
              <span className="h-0.5 w-5 bg-current" />
              <span className="h-0.5 w-4 bg-current" />
            </span>
            <span className="hidden xsmall:inline">Menu</span>
          </Popover.Button>

          {open && (
            <div
              className="fixed inset-0 z-[50] bg-black/35"
              onClick={close}
              data-testid="side-menu-backdrop"
            />
          )}

          <Transition
            show={open}
            as={Fragment}
            enter="transition ease-out duration-200"
            enterFrom="opacity-0 -translate-x-4"
            enterTo="opacity-100 translate-x-0"
            leave="transition ease-in duration-150"
            leaveFrom="opacity-100"
            leaveTo="opacity-0 -translate-x-4"
          >
            <PopoverPanel className="fixed inset-y-0 left-0 z-[51] flex w-[92vw] max-w-md flex-col bg-[#2f2824] p-7 text-white shadow-2xl">
              <div className="flex items-center justify-between">
                <span className="font-display text-2xl font-semibold">Bilal Shop</span>
                <button
                  data-testid="close-menu-button"
                  onClick={close}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20"
                  aria-label="Fermer le menu"
                >
                  <XMark />
                </button>
              </div>
              <ul className="mt-14 flex flex-col gap-7">
                {sideMenuItems.map((item) => (
                  <li key={item.href}>
                    <LocalizedClientLink
                      href={item.href}
                      className="font-display text-3xl font-medium text-white/90 transition hover:text-[#efb8a8]"
                      onClick={close}
                      data-testid={item.testId}
                    >
                      {item.label}
                    </LocalizedClientLink>
                  </li>
                ))}
              </ul>
              <div className="mt-auto flex flex-col gap-y-6 border-t border-white/15 pt-7 text-sm">
                {!!locales?.length && (
                  <div
                    className="flex justify-between"
                    onMouseEnter={languageToggleState.open}
                    onMouseLeave={languageToggleState.close}
                  >
                    <LanguageSelect
                      toggleState={languageToggleState}
                      locales={locales}
                      currentLocale={currentLocale}
                    />
                    <ArrowRightMini
                      className={clx(
                        "transition-transform duration-150",
                        languageToggleState.state ? "-rotate-90" : ""
                      )}
                    />
                  </div>
                )}
                <div
                  className="flex justify-between"
                  onMouseEnter={countryToggleState.open}
                  onMouseLeave={countryToggleState.close}
                >
                  {regions && (
                    <CountrySelect toggleState={countryToggleState} regions={regions} />
                  )}
                  <ArrowRightMini
                    className={clx(
                      "transition-transform duration-150",
                      countryToggleState.state ? "-rotate-90" : ""
                    )}
                  />
                </div>
                <p className="text-xs text-white/45">
                  © {new Date().getFullYear()} Bilal Shop. Tous droits réservés.
                </p>
              </div>
            </PopoverPanel>
          </Transition>
        </>
      )}
    </Popover>
  )
}

export default SideMenu
