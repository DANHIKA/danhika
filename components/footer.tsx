"use client";
import { ArrowUp } from "lucide-react";
import WarmTooltip, { WarmTooltipGroup } from "@/components/WarmTooltip";
import { locations, socialLinks } from "@/lib/contact-info";

function scrollToTop() {
	window.scrollTo({ top: 0, behavior: "smooth" });
}

export default function Footer() {
	return (
		<footer className="border-t bg-background text-foreground">
			{/* Socials */}
			<div className="mx-auto max-w-6xl px-4 py-6 flex justify-end">
				<WarmTooltipGroup delay={300}>
					<div className="flex items-center gap-6">
						{socialLinks.map((social) => (
							<WarmTooltip key={social.label} content={social.handle} side="top">
								<a
									href={social.href}
									target="_blank"
									rel="noopener noreferrer"
									className="relative text-sm font-semibold text-foreground hover:text-primary transition-colors link-underline"
								>
									{social.label}
								</a>
							</WarmTooltip>
						))}
					</div>
				</WarmTooltipGroup>
			</div>

			{/* Locations */}
			<div className="mx-auto max-w-6xl px-4 pb-10 grid grid-cols-1 sm:grid-cols-2 gap-8 sm:gap-12">
				{locations.map((location) => (
					<div key={location.city}>
						<h3 className="font-semibold text-foreground">{location.city}</h3>
						<p className="text-sm text-muted-foreground mt-2">
							{location.addressLines.map((line, i) => (
								<span key={line}>
									{i > 0 && <br />}
									{line}
								</span>
							))}
						</p>
						<p className="text-sm text-muted-foreground mt-3">{location.phone}</p>
						<a
							href={`mailto:${location.email}`}
							className="relative inline-block text-sm font-medium text-muted-foreground hover:text-primary transition-colors link-underline mt-1"
						>
							E-mail
						</a>
					</div>
				))}
			</div>

			{/* Bottom bar */}
			<div className="border-t">
				<div className="mx-auto max-w-6xl px-4 py-4 flex items-center justify-between gap-4">
					<p className="text-xs text-muted-foreground">
						&copy; {new Date().getFullYear()} Daniel Ntandika. All rights reserved.
					</p>
					<button
						type="button"
						onClick={scrollToTop}
						className="relative flex items-center gap-1.5 text-xs font-medium text-muted-foreground hover:text-foreground transition-colors link-underline"
					>
						Back to top
						<ArrowUp className="h-3.5 w-3.5" />
					</button>
				</div>
			</div>
		</footer>
	);
}
