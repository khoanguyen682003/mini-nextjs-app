"use client"
import Image from "next/image";
import * as React from "react"
import "./page.css";
import { ChevronDownIcon,CalendarDays } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Switch } from "@/components/ui/switch"
import { Slider } from "@/components/ui/slider"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator,} from "@/components/ui/breadcrumb"
import { NavigationMenu, NavigationMenuContent, NavigationMenuIndicator, NavigationMenuItem, NavigationMenuLink, NavigationMenuList, NavigationMenuTrigger, NavigationMenuViewport } from "@/components/ui/navigation-menu"
import { Menubar, MenubarContent, MenubarItem, MenubarMenu, MenubarSeparator, MenubarShortcut, MenubarTrigger } from "@/components/ui/menubar"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Card, CardAction, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Progress } from "@/components/ui/progress"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { HoverCard, HoverCardContent, HoverCardTrigger } from "@/components/ui/hover-card"
import { ContextMenu, ContextMenuContent, ContextMenuItem, ContextMenuTrigger } from "@/components/ui/context-menu"
import { Command, CommandDialog, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList, CommandSeparator, CommandShortcut } from "@/components/ui/command"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Calendar } from "@/components/ui/calendar"
import { Separator } from "@/components/ui/separator"
import { ChevronLeft, ChevronRight, ExternalLink, Github } from "lucide-react";
import { useEffect, useState } from "react"
export default function Home() {
  const [open, setOpen] = React.useState(false)
  const [date, setDate] = React.useState<Date | undefined>(
    new Date(2025, 5, 12))
  
    useEffect(() => {
  const container = document.getElementById("date-select")
  if (!container) return

  const selects = container.querySelectorAll("select, [role='combobox']")
  const daySelect = selects[0]
  const monthSelect = selects[1]
  const yearSelect = selects[2]
  const output = container.querySelector("p")

  let day = "", month = "", year = ""

  function isLeap(y) {
    const n = Number(y)
    return n % 4 === 0 && (n % 100 !== 0 || n % 400 === 0)
  }

  function getDays(m, y) {
    if (!m) return 31
    m = Number(m)
    if (m === 2) return isLeap(y) ? 29 : 28
    if ([4, 6, 9, 11].includes(m)) return 30
    return 31
  }

  function updateDays() {
    const daysAllowed = getDays(month, year)
    const items = daySelect?.querySelectorAll("[data-radix-select-item]")
    if (items && items.length) {
      items.forEach((it, i) => {
        const num = i + 1
        it.style.display = num <= daysAllowed ? "" : "none"
      })
    }
    if (Number(day) > daysAllowed) day = ""
  }

  function updateOutput() {
    output.textContent =
      day && month && year
        ? `Ngày đã chọn: ${day}/${month}/${year}`
        : ""
  }

  const observer = new MutationObserver(() => {
    const triggers = container.querySelectorAll("[data-state='open']")
    triggers.forEach((t) => {
      t.addEventListener("click", () => {
        setTimeout(updateDays, 0)
      })
    })
  })
  observer.observe(container, { childList: true, subtree: true })

  // lắng nghe sự kiện select item click
  container.addEventListener("click", (e) => {
    const item = e.target.closest("[data-radix-select-item]")
    if (!item) return
    const text = item.textContent.trim()

    if (/^Tháng\s/.test(text)) month = text.replace("Tháng ", "")
    else if (/^\d+$/.test(text)) {
      const val = Number(text)
      if (val >= 1 && val <= 31) day = String(val)
    } else if (/^20\d{2}$/.test(text)) year = text

    updateDays()
    updateOutput()
  })

  return () => observer.disconnect()
}, [])
  return (
    <>
      <header>
        <ChevronLeft />
        <ChevronRight/>
        <h2>Shadcn UI Showcase nhé anhhh</h2>
        <button style={{backgroundColor:"#E9298C",borderRadius:"10px"}}><ExternalLink />Visit documentation</button>
        <button style={{backgroundColor:"white",borderRadius:"10px",color:"#E60076", marginLeft:"2%",fontWeight:"bolder"}}><Github />View on Github</button>
      </header>
      <h1 className="font-bold">Shadcn UI Components</h1>
      <h2 style={{marginLeft:"0%", marginRight:"0%", textAlign:"center", fontSize:"larger"}}>Bộ sưu tập các thành phần UI của Shadcn UI</h2>
      <div id="body">
        <div id="nav" className="mr-5 w-4" style={{height:"400px"}}>
          <h3>Components</h3>
          <h3>Navigate to different component catagories</h3>
          <button><a href="">Form Controls</a></button>
          <button><a href="">Navigation</a></button>
          <button><a href="">Feedback</a></button>
          <button><a href="">Data Display</a></button>
          <button><a href="">Overlay</a></button>
          <button><a href="">Utility</a></button>
          <button><a href="">Custom Components</a></button>
        </div>
        <div id="content">
          <h1 className="font-bold mr-140 mt-14 -mb-7">Form Controls</h1>
          <div id="main">
          
          <div id="nav">
            <h3>Button</h3>
            <p>Trigger actions with customizable buttons.</p>
            <div className="flex">
              <Button variant="outline">Outline</Button>
              <Button variant="ghost">Ghost</Button>
            </div>
            <div className="flex mt-2">
              <Button variant="default">Default</Button>
              <Button variant="destructive">Destructive</Button>
            </div>
            <div className="flex mt-2">
              <Button variant="secondary">Small</Button>
              <Button variant="link">Disabled</Button>
            </div>
            
            <h3 className="mt-4"><a href="" className="text-pink-400">View Docs</a></h3>
          </div>
          <div id="nav">
            <h3>Input</h3>
            <p>Collect user input with styled text fields.</p>
            <Input placeholder="Type here"/>
            <Input placeholder="Password" className="opacity-75"/>
            <Input placeholder="Disabled" className="opacity-50"/>
             <h3 className="mt-4"><a href="" className="text-pink-400">View Docs</a></h3>
          </div>
          <div id="nav">
            <h3>TextArea</h3>
            <p>Multi-line text input for longer content.</p>
            <Textarea placeholder="Enter your message"/>
             <h3 className="mt-4"><a href="" className="text-pink-400">View Docs</a></h3>
            
          </div>
          <div id="nav">
            <h3>Select</h3>
            <p>Dropdown menu for single selection.</p>
            <Select>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Select an option" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="light">Light</SelectItem>
                <SelectItem value="dark">Dark</SelectItem>
                <SelectItem value="system">System</SelectItem>
              </SelectContent>
            </Select>
             <h3 className="mt-4"><a href="" className="text-pink-400">View Docs</a></h3>
          </div>
          <div id="nav">
            <h3>Checkbox</h3>
            <p>Toggleable input for multiple selections.</p>
            <label className="-mt-2"><Checkbox placeholder="Option 1" /><p className="mt-0">Option 1</p></label>
            <label className="-mt-2"><Checkbox variant="disabled" /><p className="mt-0 text-gray-400">Disabled</p></label>

             <h3 className="mt-4"><a href="" className="text-pink-400">View Docs</a></h3>
          </div>
          <div id="nav">
            <h3>Radio Group</h3>
            <p>Single-selection radio buttons.</p>
            <RadioGroup defaultValue="option-one">
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="option-one" id="option-one" style={{padding:"8px"}}/>
                <Label htmlFor="option-one">Option One</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="option-two" id="option-two" style={{padding:"8px"}}/>
                <Label htmlFor="option-two">Option Two</Label>
              </div>
            </RadioGroup>
             <h3 className="mt-4"><a href="" className="text-pink-400">View Docs</a></h3>
          </div>
          <div id="nav">
            <h3>Switch</h3>
            <p>Toggle between two states.</p>
            <div className="flex items-center space-x-2">
              <Switch/>
              <Label htmlFor="airplane-mode">Toggle</Label>
            </div>
            <div className="flex items-center space-x-2" style={{marginTop:"2%"}}>
              <Switch/>
              <Label htmlFor="airplane-mode">Disabled</Label>
            </div>
             <h3 className="mt-4"><a href="" className="text-pink-400">View Docs</a></h3>
          </div>
          <div id="nav">
            <h3>Slider</h3>
            <p>Adjustable range input.</p>
            <Slider defaultValue={[33]} max={100} step={1} />
             <h3 className="mt-4"><a href="" className="text-pink-400">View Docs</a></h3>
          </div>
          <div id="nav">
            <h3>Toggle</h3>
            <p>Button-like toggle with variants.</p>
            <ToggleGroup type="single">
              <ToggleGroupItem value="a" className="bg-[#E60076]">Toggle</ToggleGroupItem>
              <ToggleGroupItem value="b">Outline</ToggleGroupItem>
              <ToggleGroupItem value="c" className="bg-[#E60076]">Small</ToggleGroupItem>
            </ToggleGroup>
            
             <h3 className="mt-4"><a href="" className="text-pink-400">View Docs</a></h3>
          </div>
          </div>
          <h1 className="font-bold mr-150 mt-14 -mb-7">Navigation</h1>
          <div id="main">
          <div id="nav">
            <h3>Tabs</h3>
            <p>Organize content with tabbed navigation.</p>
            <Tabs defaultValue="account" className="w-[400px]">
              <TabsList>
                <TabsTrigger value="account">Account</TabsTrigger>
                <TabsTrigger value="password">Password</TabsTrigger>
              </TabsList>
              <TabsContent value="account" >Make changes to your account here.</TabsContent>
              <TabsContent value="password" >Change your password here.</TabsContent>
            </Tabs>
             <h3 className="mt-4"><a href="" className="text-pink-400">View Docs</a></h3>
          </div>
          <div id="nav">
            <h3>Breadcrumb</h3>
            <p>Show navigation hierarchy.</p>
            <Breadcrumb>
              <BreadcrumbList style={{color:"pink"}}>
                <BreadcrumbItem>
                  <BreadcrumbLink href="/">Home</BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                  <BreadcrumbLink href="/components">Components</BreadcrumbLink>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
             <h3 className="mt-4"><a href="" className="text-pink-400">View Docs</a></h3>
          </div>
          <div id="nav">
            <h3>Navigation Menu</h3>
            <p>Dropdown-style navigation bar.</p>
            <NavigationMenu>
              <NavigationMenuList style={{backgroundColor:"#861043",borderRadius:"10px"}}>
                <NavigationMenuItem>
                  <NavigationMenuTrigger>Menu</NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <NavigationMenuLink>Link</NavigationMenuLink>
                    <NavigationMenuLink>Link 2</NavigationMenuLink>
                  </NavigationMenuContent>
                </NavigationMenuItem>
              </NavigationMenuList>
            </NavigationMenu>
             <h3 className="mt-4"><a href="" className="text-pink-400">View Docs</a></h3>
          </div>
          <div id="nav">
            <h3>Menubar</h3>
            <p>Accessible menu bar for applications.</p>
            <Menubar>
              <MenubarMenu>
                <MenubarTrigger>File</MenubarTrigger>
                <MenubarContent>
                  <MenubarItem>
                    New Tab <MenubarShortcut>⌘T</MenubarShortcut>
                  </MenubarItem>
                  <MenubarItem>New Window</MenubarItem>
                  <MenubarSeparator />
                  <MenubarItem>Share</MenubarItem>
                  <MenubarSeparator />
                  <MenubarItem>Print</MenubarItem>
                </MenubarContent>
              </MenubarMenu>
            </Menubar>
             <h3 className="mt-4"><a href="" className="text-pink-400">View Docs</a></h3>
          </div>
          <div id="nav">
            <h3>Dropdown Menu</h3>
            <p>Contextual menu for actions.</p>
            <DropdownMenu>
              <DropdownMenuTrigger className="bg-white text-[#FB64B6] rounded-md">Open</DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuLabel>My Account</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem>Profile</DropdownMenuItem>
                <DropdownMenuItem>Billing</DropdownMenuItem>
                <DropdownMenuItem>Team</DropdownMenuItem>
                <DropdownMenuItem>Subscription</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
             <h3 className="mt-4"><a href="" className="text-pink-400">View Docs</a></h3>
          </div>
          </div>
          <h1 className="font-bold mr-155 mt-14 -mb-7">Feedback</h1>
          <div id="main">
          <div id="nav">
            <h3>Alert</h3>
            <p>Display important messages or warnings.</p>
            <Alert variant="default | destructive" style={{backgroundColor:"#861043",border:"none"}}>
              <AlertTitle className="text-[#FDA5D5]">Heads up!</AlertTitle>
              <AlertDescription className="text-white">
                You can add components and dependencies to your app using the cli.
              </AlertDescription>
            </Alert>
             <h3 className="mt-4"><a href="" className="text-pink-400">View Docs</a></h3>
          </div>
          <div id="nav">
            <h3>Alert Dialog</h3>
            <p>Modal for critical confirmations.</p>
            <AlertDialog>
              <AlertDialogTrigger className="bg-white text-[#FB64B6] rounded-md">Show Dialog</AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                  <AlertDialogDescription>
                    This action cannot be undone. This will permanently delete your account
                    and remove your data from our servers.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>Cancel</AlertDialogCancel>
                  <AlertDialogAction>Continue</AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
             <h3 className="mt-4"><a href="" className="text-pink-400">View Docs</a></h3>
          </div>
          <div id="nav">
            <h3>Tooltip</h3>
            <p>Show additional info on hover.</p>
            <Tooltip>
              <TooltipTrigger className="bg-[#E60076] rounded-md">Hover Me</TooltipTrigger>
              <TooltipContent>
                <p>Add to library</p>
              </TooltipContent>
            </Tooltip>
             <h3 className="mt-4"><a href="" className="text-pink-400">View Docs</a></h3>
          </div>
          <div id="nav">
            <h3>Popover</h3>
            <p>Display content in a floating container.</p>
            <Popover>
              <PopoverTrigger className="bg-white text-[#FB64B6] rounded-md">Open Popover</PopoverTrigger>
              <PopoverContent>Place content for the popover here.</PopoverContent>
            </Popover>
             <h3 className="mt-4"><a href="" className="text-pink-400">View Docs</a></h3>
          </div>
          </div>
          <h1 className="font-bold mr-150 mt-14 -mb-7">Data Display</h1>
          <div id="main">
          <div id="nav">
            <h3>Card</h3>
            <p>Flexible container for content.</p>
            <Card className="bg-[#861043] border-none">
              <CardHeader>
                <CardTitle className="text-white">Card Title</CardTitle>
                <CardDescription className="text-white">Card Description</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="mt-2 text-white">This is a sample card content.</p>
              </CardContent>

            </Card>
             <h3 className="mt-4"><a href="" className="text-pink-400">View Docs</a></h3>
          </div>
          <div id="nav">
            <h3>Badge</h3>
            <p>Small labels for status or categories.</p>
            <div className="flex items-center space-x-2">
              <Badge variant="default |outline | secondary | destructive" style={{backgroundColor:"#E60076", border:"none"}}>Default</Badge>
            </div>
            <div className="flex items-center space-x-2 mt-2">
              <Badge variant="default |outline | secondary | destructive" style={{backgroundColor:"#861043", border:"none"}}>Secondary</Badge>
            </div>
            <div className="flex items-center space-x-2 mt-2">
              <Badge variant="default |outline | secondary | destructive" style={{backgroundColor:"#E7000B", border:"none"}}>Destructive</Badge>
            </div>
            <div className="flex items-center space-x-2 mt-2">
              <Badge variant="default |outline | secondary | destructive" style={{background:"none", color:"#FB64B6",border:"#FB64B6 1px solid"}}>Outline</Badge>
            </div>
             <h3 className="mt-4"><a href="" className="text-pink-400">View Docs</a></h3>
          </div>
          <div id="nav">
            <h3>Avatar</h3>
            <p>Dropdown menu for single selection.</p>
            <Avatar>
              <AvatarImage src="https://github.com/shadcn.png" />
              <AvatarFallback>CN</AvatarFallback>
            </Avatar>
             <h3 className="mt-4"><a href="" className="text-pink-400">View Docs</a></h3>
          </div>
          <div id="nav">
            <h3>Table</h3>
            <p>Display data in a tabular format.</p>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-[100px]" style={{color:"#FB64B6"}}>Name</TableHead>
                  <TableHead style={{color:"#FB64B6"}}>Role</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                <TableRow>
                  <TableHead className="w-[100px]" style={{color:"white"}}>Jane Smith</TableHead>
                  <TableHead style={{color:"white"}}>Designer</TableHead>
                </TableRow>
              </TableBody>
              <TableBody>
                <TableRow>
                  <TableHead className="w-[100px]" style={{color:"white"}}>John Doe</TableHead>
                  <TableHead style={{color:"white"}}>Developer</TableHead>
                </TableRow>
              </TableBody>
            </Table>
             <h3 className="mt-4"><a href="" className="text-pink-400">View Docs</a></h3>
          </div>
          <div id="nav">
            <h3>Accordion</h3>
            <p>Collapsible content sections.</p>
            <Accordion type="single" collapsible>
            <AccordionItem value="item-1">
              <AccordionTrigger>Section 1</AccordionTrigger>
              <AccordionContent>
                Yes. It adheres to the WAI-ARIA design pattern.
              </AccordionContent>
              <AccordionTrigger>Section 2</AccordionTrigger>
              <AccordionContent>
                Yes. It adheres to the WAI-ARIA design pattern.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
           <h3 className="mt-4"><a href="" className="text-pink-400">View Docs</a></h3>
          </div>
          <div id="nav">
            <h3>Progress</h3>
            <p>Show task or process completion.</p>
            <Progress value={33} style={{color:"#E60076"}}/>
            <h3 style={{marginTop:"10%"}}><a href="">View Docs</a></h3>
          </div>
          </div>
          <h1 style={{fontWeight:"bolder",marginTop:"5%",marginBottom:"-3%", textAlign:"left",marginLeft:"12%"}}>Overlay</h1>
          <div id="main">
          <div id="nav">
            <h3>Dialog</h3>
            <p>Modal for user interaction.</p>
            <Dialog>
              <DialogTrigger style={{backgroundColor:"white",color:"#FB64B6", borderRadius:"10px"}}>Open Dialog</DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Are you absolutely sure?</DialogTitle>
                  <DialogDescription>
                    This action cannot be undone. This will permanently delete your account
                    and remove your data from our servers.
                  </DialogDescription>
                </DialogHeader>
              </DialogContent>
            </Dialog>
             <h3 className="mt-4"><a href="" className="text-pink-400">View Docs</a></h3>
          </div>
          <div id="nav">
            <h3>Sheet</h3>
            <p>Side panel for additional content.</p>
            <Sheet>
              <SheetTrigger style={{backgroundColor:"white",color:"#FB64B6", borderRadius:"10px"}}>Open Sheet</SheetTrigger>
              <SheetContent>
                <SheetHeader>
                  <SheetTitle>Are you absolutely sure?</SheetTitle>
                  <SheetDescription>
                    This action cannot be undone. This will permanently delete your account
                    and remove your data from our servers.
                  </SheetDescription>
                </SheetHeader>
              </SheetContent>
            </Sheet>
             <h3 className="mt-4"><a href="" className="text-pink-400">View Docs</a></h3>
          </div>
          <div id="nav">
            <h3>Hover Card</h3>
            <p>Content revealed on hover.</p>
            <HoverCard>
              <HoverCardTrigger style={{color:"#E60076"}}>Hover me</HoverCardTrigger>
              <HoverCardContent>
                The React Framework – created and maintained by @vercel.
              </HoverCardContent>
            </HoverCard>
             <h3 className="mt-4"><a href="" className="text-pink-400">View Docs</a></h3>
          </div>
          
          <div id="nav">
            <h3>Context Menu</h3>
            <p>Right-click menu for actions.</p>
            <ContextMenu>
              <ContextMenuTrigger style={{backgroundColor:"#861043", padding:"5%",borderRadius:"10px"}}>Right click here</ContextMenuTrigger>
              <ContextMenuContent>
                <ContextMenuItem>Profile</ContextMenuItem>
                <ContextMenuItem>Billing</ContextMenuItem>
                <ContextMenuItem>Team</ContextMenuItem>
                <ContextMenuItem>Subscription</ContextMenuItem>
              </ContextMenuContent>
            </ContextMenu>
             <h3 className="mt-4"><a href="" className="text-pink-400">View Docs</a></h3>
          </div>
          </div>
          <h1 style={{fontWeight:"bolder",marginTop:"5%",marginBottom:"-3%", textAlign:"left",marginLeft:"12%"}}>Utility</h1>
          <div id="main">
          <div id="nav">
            <h3>Command</h3>
            <p>Searchable command palette.</p>
            <Command className="bg-[#861043] h-50">
              <CommandInput placeholder="Type a command or search..." />
              <CommandList>
                <CommandEmpty>No results found.</CommandEmpty>
                <CommandGroup heading="Suggestions">
                  <CommandItem>Calendar</CommandItem>
                  <CommandItem>Search Emoji</CommandItem>
                </CommandGroup>
              </CommandList>
            </Command>
             <h3 className="mt-4"><a href="" className="text-pink-400">View Docs</a></h3>
          </div>
          <div id="nav">
            <h3>Scroll Area</h3>
            <p>Scrollable content with custom scrollbars.</p>
            <ScrollArea className="h-[200px] w-[200px] rounded-md border border-[#C6005C] p-4">
              Jokester began sneaking into the castle in the middle of the night and leaving
              jokes all over the place: under the king's pillow, in his soup, even in the
              royal toilet. The king was furious, but he couldn't seem to stop Jokester. And
              then, one day, the people of the kingdom discovered that the jokes left by
              Jokester were so funny that they couldn't help but laugh. And once they
              started laughing, they couldn't stop.
            </ScrollArea>
             <h3 className="mt-4"><a href="" className="text-pink-400">View Docs</a></h3>
          </div>
          <div id="nav">
            <h3>Separator</h3>
            <p>Visual divider for content.</p>
            <p>Section 1</p>
            <Separator className="mt-2"/>
            <p className="mt-2">Section 2</p>
             <h3 className="mt-4"><a href="" className="text-pink-400">View Docs</a></h3>
          </div>      
        </div>
        <h1 style={{fontWeight:"bolder",marginTop:"5%",marginBottom:"2%", textAlign:"left",marginLeft:"12%"}}>Custom Components</h1>
        <div id="date-components">
          <h2 id="blue">Bộ chọn ngày dạng Dropdown</h2>
          <p>Chọn ngày, tháng và năm từ các menu thả xuống</p>
          <div id="date-select">
            <Select>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Chọn ngày" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="1">1</SelectItem>
                <SelectItem value="2">2</SelectItem>
                <SelectItem value="3">3</SelectItem>
                <SelectItem value="4">4</SelectItem>
                <SelectItem value="5">5</SelectItem>
                <SelectItem value="6">6</SelectItem>
                <SelectItem value="7">7</SelectItem>
                <SelectItem value="8">8</SelectItem>
                <SelectItem value="9">9</SelectItem>
                <SelectItem value="10">10</SelectItem>
                <SelectItem value="11">11</SelectItem>
                <SelectItem value="12">12</SelectItem>
                <SelectItem value="13">13</SelectItem>
                <SelectItem value="14">14</SelectItem>
                <SelectItem value="15">15</SelectItem>
                <SelectItem value="16">16</SelectItem>
                <SelectItem value="17">17</SelectItem>
                <SelectItem value="18">18</SelectItem>
                <SelectItem value="19">19</SelectItem>
                <SelectItem value="20">20</SelectItem>
                <SelectItem value="21">21</SelectItem>
                <SelectItem value="22">22</SelectItem>
                <SelectItem value="23">23</SelectItem>
                <SelectItem value="24">24</SelectItem>
                <SelectItem value="25">25</SelectItem>
                <SelectItem value="26">26</SelectItem>
                <SelectItem value="27">27</SelectItem>
                <SelectItem value="28">28</SelectItem>
                <SelectItem value="29">29</SelectItem>
                <SelectItem value="30">30</SelectItem>
                <SelectItem value="31">31</SelectItem>
              </SelectContent>
            </Select>

            <Select>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Chọn tháng" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="1">Tháng 1</SelectItem>
                <SelectItem value="2">Tháng 2</SelectItem>
                <SelectItem value="3">Tháng 3</SelectItem>
                <SelectItem value="4">Tháng 4</SelectItem>
                <SelectItem value="5">Tháng 5</SelectItem>
                <SelectItem value="6">Tháng 6</SelectItem>
                <SelectItem value="7">Tháng 7</SelectItem>
                <SelectItem value="8">Tháng 8</SelectItem>
                <SelectItem value="9">Tháng 9</SelectItem>
                <SelectItem value="10">Tháng 10</SelectItem>
                <SelectItem value="11">Tháng 11</SelectItem>
                <SelectItem value="12">Tháng 12</SelectItem>
              </SelectContent>
            </Select>

            <Select>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Chọn năm" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="2025">2025</SelectItem>
                <SelectItem value="2026">2026</SelectItem>
                <SelectItem value="2027">2027</SelectItem>
                <SelectItem value="2028">2028</SelectItem>
                <SelectItem value="2029">2029</SelectItem>
                <SelectItem value="2030">2030</SelectItem>
                <SelectItem value="2031">2031</SelectItem>
                <SelectItem value="2032">2032</SelectItem>
                <SelectItem value="2033">2033</SelectItem>
                <SelectItem value="2034">2034</SelectItem>
                <SelectItem value="2035">2035</SelectItem>
              </SelectContent>
            </Select>

            <p></p>
          </div>
          
          <h2 id="blue">Bộ chọn ngày dạng Popover</h2>
          <p>Chọn ngày từ lịch trong một cửa sổ bật lên.</p>
          <div className="flex flex-col gap-3">
            <Label htmlFor="date" className="px-1">
              Date of birth
            </Label>
            <Popover open={open} onOpenChange={setOpen}>
              <PopoverTrigger asChild>
                <Button
                  variant="outline"
                  id="date"
                  className="w-48 justify-between font-normal"
                >
                  <CalendarDays />
                  {date ? date.toLocaleDateString() : "Select date"}
                  <ChevronDownIcon />
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto overflow-hidden p-0" align="start">
                <Calendar
                  mode="single"
                  selected={date}
                  captionLayout="dropdown"
                  onSelect={(date) => {
                    setDate(date)
                    setOpen(false)
                  }}
                />
              </PopoverContent>
            </Popover>
          </div>
          <h2 id="blue">Bộ chọn ngày dạng Inline</h2>
          <p>Lịch cố định để chọn ngày trực tiếp.</p>
          <Calendar
            mode="single"
            defaultMonth={date}
            numberOfMonths={2}
            selected={date}
            onSelect={setDate}
            className="rounded-lg border shadow-sm"
          />
          <h2 id="blue">Bộ chọn ngày đa năng</h2>
          <p>Chọn ngày, tháng hoặc năm từ lịch.</p>
          <Select>
            <SelectTrigger className="w-[180px]" style={{width:"62.8em"}}>
              <SelectValue placeholder="Chọn ngày" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="light">1</SelectItem>
                <SelectItem value="light">2</SelectItem>
                <SelectItem value="light">3</SelectItem>
                <SelectItem value="light">4</SelectItem>
                <SelectItem value="light">5</SelectItem>
                <SelectItem value="light">6</SelectItem>
                <SelectItem value="light">7</SelectItem>
                <SelectItem value="light">8</SelectItem>
                <SelectItem value="light">9</SelectItem>
                <SelectItem value="light">10</SelectItem>
                <SelectItem value="light">11</SelectItem>
                <SelectItem value="light">12</SelectItem>
                <SelectItem value="light">13</SelectItem>
                <SelectItem value="light">14</SelectItem>
                <SelectItem value="light">15</SelectItem>
                <SelectItem value="light">16</SelectItem>
                <SelectItem value="light">17</SelectItem>
                <SelectItem value="light">18</SelectItem>
                <SelectItem value="light">19</SelectItem>
                <SelectItem value="light">20</SelectItem>
                <SelectItem value="light">21</SelectItem>
                <SelectItem value="light">22</SelectItem>
                <SelectItem value="light">23</SelectItem>
                <SelectItem value="light">24</SelectItem>
                <SelectItem value="light">25</SelectItem>
                <SelectItem value="light">26</SelectItem>
                <SelectItem value="light">27</SelectItem>
                <SelectItem value="light">28</SelectItem>
                <SelectItem value="light">29</SelectItem>
                <SelectItem value="light">30</SelectItem>
                <SelectItem value="light">31</SelectItem>
            </SelectContent>
          </Select>
          <Tabs defaultValue="account" className="w-[400px]">
              <TabsList style={{width:"55em", marginTop:"2%"}}>
                <TabsTrigger value="account">Chọn tháng</TabsTrigger>
                <TabsTrigger value="password">Chọn năm</TabsTrigger>
              </TabsList>
              <TabsContent value="account">
                <Select>
                  <SelectTrigger className="w-[180px]" style={{width:"63em"}}>
                  <SelectValue placeholder="Chọn tháng" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="light">Tháng 1</SelectItem>
                    <SelectItem value="dark">Tháng 2</SelectItem>
                    <SelectItem value="system">Tháng 3</SelectItem>
                    <SelectItem value="light">Tháng 4</SelectItem>
                    <SelectItem value="dark">Tháng 5</SelectItem>
                    <SelectItem value="system">Tháng 6</SelectItem>
                    <SelectItem value="light">Tháng 7</SelectItem>
                    <SelectItem value="dark">Tháng 8</SelectItem>
                    <SelectItem value="system">Tháng 9</SelectItem>
                    <SelectItem value="light">Tháng 10</SelectItem>
                    <SelectItem value="dark">Tháng 11</SelectItem>
                    <SelectItem value="system">Tháng 12</SelectItem>
                  </SelectContent>
                </Select>
              </TabsContent>
              <TabsContent value="password" style={{width:"50%"}}>
                <Select>
                  <SelectTrigger className="w-[180px]" style={{width:"63em"}}>
                  <SelectValue placeholder="Chọn năm"/>
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="light">2025</SelectItem>
                    <SelectItem value="light">2026</SelectItem>
                    <SelectItem value="light">2027</SelectItem>
                    <SelectItem value="light">2028</SelectItem>
                    <SelectItem value="light">2029</SelectItem>
                    <SelectItem value="light">2030</SelectItem>
                    <SelectItem value="light">2031</SelectItem>
                    <SelectItem value="light">2032</SelectItem>
                    <SelectItem value="light">2033</SelectItem>
                    <SelectItem value="light">2034</SelectItem>
                    <SelectItem value="light">2035</SelectItem>
                  </SelectContent>
                </Select>
              </TabsContent>
            </Tabs>
        </div>
      </div>
          
        </div>
        
    </>
  );
}
{/* Code để hiện list kéo ngang chứa hình và văn bản chú thích

              export interface Artwork {
                artist: string
                art: string
              }

              export const works: Artwork[] = [
                {
                  artist: "Ornella Binni",
                  art: "https://images.unsplash.com/photo-1465869185982-5a1a7522cbcb?auto=format&fit=crop&w=300&q=80",
                },
                {
                  artist: "Tom Byrom",
                  art: "https://images.unsplash.com/photo-1548516173-3cabfa4607e9?auto=format&fit=crop&w=300&q=80",
                },
                {
                  artist: "Vladimir Malyavko",
                  art: "https://images.unsplash.com/photo-1494337480532-3725c85fd2ab?auto=format&fit=crop&w=300&q=80",
                },
              ]

              export function ScrollAreaHorizontalDemo() {
                return (
                  <ScrollArea className="w-96 rounded-md border whitespace-nowrap">
                    <div className="flex w-max space-x-4 p-4">
                      {works.map((artwork) => (
                        <figure key={artwork.artist} className="shrink-0">
                          <div className="overflow-hidden rounded-md">
                            <Image
                              src={artwork.art}
                              alt={`Photo by ${artwork.artist}`}
                              className="aspect-[3/4] h-fit w-fit object-cover"
                              width={300}
                              height={400}
                            />
                          </div>
                          <figcaption className="text-muted-foreground pt-2 text-xs">
                            Photo by{" "}
                            <span className="text-foreground font-semibold">
                              {artwork.artist}
                            </span>
                          </figcaption>
                        </figure>
                      ))}
                    </div>
                    <ScrollBar orientation="horizontal" />
                  </ScrollArea>
                )
              }
              */}
