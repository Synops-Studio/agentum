"use client"

import * as React from "react"
import {
  MessageScroller as MessageScrollerPrimitive,
  useMessageScroller,
  useMessageScrollerScrollable,
  useMessageScrollerVisibility,
} from "@shadcn/react/message-scroller"
import { cn } from "cn"

import { ArrowDownIcon } from "lucide-react"
import { Button as GlisseButton } from "glisse"

type GlisseMessageScrollerButtonProps = React.ComponentProps<typeof GlisseButton> & {
  showChildren: boolean
}

const GlisseMessageScrollerButton = React.forwardRef<
  HTMLButtonElement,
  GlisseMessageScrollerButtonProps
>(function GlisseMessageScrollerButton(
  { children, showChildren, ...props },
  ref
) {
  return (
    <GlisseButton
      {...props}
      ref={ref}
      variant={props.variant ?? "glass"}
      size={props.size ?? "md"}
      icon={<ArrowDownIcon />}
    >
      {showChildren ? children : null}
    </GlisseButton>
  )
})

function MessageScrollerProvider(
  props: React.ComponentProps<typeof MessageScrollerPrimitive.Provider>
) {
  return <MessageScrollerPrimitive.Provider {...props} />
}

function MessageScroller({
  className,
  ...props
}: React.ComponentProps<typeof MessageScrollerPrimitive.Root>) {
  return (
    <MessageScrollerPrimitive.Root
      data-slot="message-scroller"
      className={cn(
        "group/message-scroller relative flex size-full min-h-0 flex-col overflow-hidden",
        className
      )}
      {...props}
    />
  )
}

function MessageScrollerViewport({
  className,
  ...props
}: React.ComponentProps<typeof MessageScrollerPrimitive.Viewport>) {
  return (
    <MessageScrollerPrimitive.Viewport
      data-slot="message-scroller-viewport"
      className={cn(
        "size-full min-h-0 min-w-0 scroll-fade-b scrollbar-thin scrollbar-gutter-stable overflow-y-auto overscroll-contain contain-content data-autoscrolling:scrollbar-thumb-transparent data-autoscrolling:scrollbar-track-transparent data-pending-scroll:invisible",
        className
      )}
      {...props}
    />
  )
}

function MessageScrollerContent({
  className,
  ...props
}: React.ComponentProps<typeof MessageScrollerPrimitive.Content>) {
  return (
    <MessageScrollerPrimitive.Content
      data-slot="message-scroller-content"
      className={cn("flex h-max min-h-full flex-col gap-8", className)}
      {...props}
    />
  )
}

function MessageScrollerItem({
  className,
  scrollAnchor = false,
  ...props
}: React.ComponentProps<typeof MessageScrollerPrimitive.Item>) {
  return (
    <MessageScrollerPrimitive.Item
      data-slot="message-scroller-item"
      scrollAnchor={scrollAnchor}
      className={cn(
        "min-w-0 shrink-0 [contain-intrinsic-size:auto_10rem] [content-visibility:auto]",
        className
      )}
      {...props}
    />
  )
}

function MessageScrollerButton({
  direction = "end",
  className,
  children,
  render,
  variant = "glass",
  size = "md",
  style,
  ...props
}: React.ComponentProps<typeof MessageScrollerPrimitive.Button> &
  Pick<React.ComponentProps<typeof GlisseButton>, "variant" | "size">) {
  const label = direction === "end" ? "Scroll to end" : "Scroll to start"
  const hiddenDirectionClass =
    direction === "end"
      ? "data-[direction=end]:has-[[data-slot=message-scroller-button][data-active=false]]:translate-y-full"
      : "data-[direction=start]:has-[[data-slot=message-scroller-button][data-active=false]]:-translate-y-full"

  return (
    <div
      data-slot="message-scroller-button-positioner"
      data-direction={direction}
      style={style}
      className={cn(
        "absolute left-1/2 transition-[translate,scale,opacity] duration-200 has-[[data-slot=message-scroller-button][data-active=false]]:pointer-events-none has-[[data-slot=message-scroller-button][data-active=true]]:pointer-events-auto has-[[data-slot=message-scroller-button][data-active=false]]:scale-95 has-[[data-slot=message-scroller-button][data-active=false]]:opacity-0 has-[[data-slot=message-scroller-button][data-active=false]]:duration-400 has-[[data-slot=message-scroller-button][data-active=false]]:ease-[cubic-bezier(0.7,0,0.84,0)] has-[[data-slot=message-scroller-button][data-active=true]]:translate-y-0 has-[[data-slot=message-scroller-button][data-active=true]]:scale-100 has-[[data-slot=message-scroller-button][data-active=true]]:opacity-100 has-[[data-slot=message-scroller-button][data-active=true]]:ease-[cubic-bezier(0.23,1,0.32,1)] data-[direction=end]:bottom-4 data-[direction=start]:top-4 data-[direction=start]:[&_svg]:rotate-180 -translate-x-1/2",
        hiddenDirectionClass,
        className
      )}
    >
      <MessageScrollerPrimitive.Button
        data-slot="message-scroller-button"
        data-direction={direction}
        data-variant={variant}
        data-size={size}
        aria-label={label}
        direction={direction}
        className="relative"
        render={
          render ?? (
            <GlisseMessageScrollerButton
              variant={variant}
              size={size}
              showChildren={children != null}
            />
          )
        }
        {...props}
      >
        {children ?? <span className="sr-only">{label}</span>}
      </MessageScrollerPrimitive.Button>
    </div>
  )
}

export {
  MessageScrollerProvider,
  MessageScroller,
  MessageScrollerViewport,
  MessageScrollerContent,
  MessageScrollerItem,
  MessageScrollerButton,
  useMessageScroller,
  useMessageScrollerScrollable,
  useMessageScrollerVisibility,
}
