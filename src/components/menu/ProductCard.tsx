import type { Product } from '../../types';
import { urlFor } from '../../lib/sanity';
import { addCartItem } from '../../store/cart';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '../ui/accordion';
import { Plus, Terminal, Sparkles, ShoppingBag, Cpu, Info } from "lucide-react";
import { useStore } from '@nanostores/react';
import { themeStore } from '@/store/themeStore';
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog";
import {
    Carousel,
    CarouselContent,
    CarouselItem,
    CarouselNext,
    CarouselPrevious,
} from "@/components/ui/carousel";
import { ScrollArea } from "@/components/ui/scroll-area";

interface Props {
    product: Product;
}

export function ProductCard({ product }: Props) {
    const theme = useStore(themeStore);

    if (theme === 'tech') {
        const gallery = product.images && product.images.length > 0 
            ? product.images 
            : [product.image];

        return (
            <Card className="bg-black/80 border-2 border-primary rounded-none shadow-[0_0_15px_rgba(34,197,94,0.2)] hover:shadow-[0_0_25px_rgba(34,197,94,0.4)] transition-all duration-300 flex flex-col h-full text-primary font-['IBM_Plex_Mono'] overflow-hidden group">
                {/* Image Slider Header */}
                <div className="relative h-64 overflow-hidden border-b-2 border-primary/30 bg-black/50">
                    <Carousel className="w-full h-full" opts={{ loop: true }}>
                        <CarouselContent className="-ml-0 h-full">
                            {gallery.map((img: any, index: number) => (
                                <CarouselItem key={index} className="pl-0 h-full flex items-center justify-center">
                                    <img
                                        src={urlFor(img).width(600).url()}
                                        alt={`${product.name} - ${index}`}
                                        className="max-w-full max-h-full object-contain grayscale brightness-75 group-hover:grayscale-0 group-hover:brightness-100 transition-all duration-500 p-2"
                                    />
                                </CarouselItem>
                            ))}
                        </CarouselContent>
                        {gallery.length > 1 && (
                            <>
                                <CarouselPrevious className="left-2 bg-black/50 border-primary text-primary hover:bg-primary hover:text-black z-30" />
                                <CarouselNext className="right-2 bg-black/50 border-primary text-primary hover:bg-primary hover:text-black z-30" />
                            </>
                        )}
                    </Carousel>
                    <div className="absolute top-2 left-2 z-20 bg-primary text-black text-[10px] px-1 font-bold">
                        SYS_ID: {product._id.slice(-4).toUpperCase()}
                    </div>
                    <div className="absolute inset-0 bg-primary/10 pointer-events-none" />
                </div>

                <CardHeader className="pb-2">
                    <div className="flex flex-col gap-1">
                        <span className="text-[10px] opacity-70 uppercase tracking-tighter flex items-center gap-1">
                            <Terminal size={10} /> root@menu_v1.0.4:~$
                        </span>
                        <CardTitle className="text-xl font-bold uppercase tracking-tight">
                            &gt; {product.name}_
                        </CardTitle>
                    </div>
                </CardHeader>

                <CardContent className="flex-grow pt-0 text-sm">
                    <p className="text-primary/70 mb-2 leading-tight line-clamp-2">
                        {product.description || "NO_DESCRIPTION_AVAILABLE"}
                    </p>
                    <div className="text-xs border-t border-primary/20 pt-2 font-bold flex justify-between items-center">
                        <span>PRICE: ${product.price}</span>
                        
                        <Dialog>
                            <DialogTrigger asChild>
                                <button className="flex items-center gap-1 hover:text-white transition-colors">
                                    <Info size={14} /> [SPECS]
                                </button>
                            </DialogTrigger>
                            <DialogContent className="bg-black border-2 border-primary text-primary font-['IBM_Plex_Mono'] max-w-2xl">
                                <DialogHeader>
                                    <DialogTitle className="text-2xl font-bold uppercase border-b-2 border-primary pb-2 flex items-center gap-2">
                                        <Cpu className="animate-pulse" /> SPEC_SHEET::{product.name.toUpperCase()}
                                    </DialogTitle>
                                </DialogHeader>
                                <ScrollArea className="max-h-[60vh] mt-4">
                                    <div className="space-y-6">
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                            {gallery.map((img: any, i: number) => (
                                                <img 
                                                    key={i}
                                                    src={urlFor(img).width(400).url()} 
                                                    className="border border-primary/30 grayscale hover:grayscale-0 transition-all"
                                                />
                                            ))}
                                        </div>
                                        
                                        <div className="space-y-2">
                                            <h4 className="text-lg font-bold bg-primary text-black px-2 w-fit">TECHNICAL_DATA</h4>
                                            <div className="grid grid-cols-1 gap-1 border border-primary/20 p-4">
                                                {product.specs && product.specs.length > 0 ? (
                                                    product.specs.map((spec, i) => (
                                                        <div key={i} className="flex justify-between border-b border-primary/10 py-1">
                                                            <span className="opacity-60">{spec.label.toUpperCase()}:</span>
                                                            <span className="font-bold">{spec.value}</span>
                                                        </div>
                                                    ))
                                                ) : (
                                                    <p className="opacity-40 italic">NO_ADDITIONAL_SPECS_FOUND</p>
                                                )}
                                            </div>
                                        </div>

                                        <div className="space-y-2">
                                            <h4 className="text-lg font-bold bg-primary text-black px-2 w-fit">DESCRIPTION_LOG</h4>
                                            <p className="text-sm leading-relaxed border-l-2 border-primary pl-4 py-2">
                                                {product.description}
                                            </p>
                                        </div>
                                    </div>
                                </ScrollArea>
                                <div className="mt-6 border-t-2 border-primary pt-4 flex justify-between items-center">
                                    <span className="text-2xl font-bold">VAL: ${product.price}</span>
                                    <Button 
                                        onClick={() => addCartItem(product)}
                                        className="bg-primary text-black hover:bg-white transition-colors rounded-none font-bold px-8"
                                    >
                                        CONFIRM_PURCHASE()
                                    </Button>
                                </div>
                            </DialogContent>
                        </Dialog>
                    </div>
                </CardContent>

                <CardFooter className="pt-2">
                    <Button
                        onClick={() => addCartItem(product)}
                        className="w-full bg-primary hover:bg-primary/80 text-black font-bold rounded-none uppercase tracking-tighter"
                    >
                        EXECUTE_ADD_TO_CART()
                    </Button>
                </CardFooter>
            </Card>
        );
    }

    if (theme === 'bakery') {
        return (
            <Card className="bg-white border-none rounded-3xl shadow-xl shadow-rose-200/50 hover:shadow-rose-300/50 transition-all duration-500 flex flex-col h-full text-rose-900 overflow-hidden group">
                <div className="relative h-56 p-4">
                    <div className="w-full h-full rounded-2xl overflow-hidden shadow-inner bg-rose-50">
                        <img
                            src={urlFor(product.image).width(400).height(300).url()}
                            alt={product.name}
                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                    </div>
                    <div className="absolute top-6 right-6 bg-white/90 backdrop-blur-sm p-2 rounded-full shadow-lg">
                        <Sparkles className="text-rose-400 h-4 w-4" />
                    </div>
                </div>

                <CardHeader className="text-center pt-0">
                    <CardTitle className="font-['Dancing_Script'] text-3xl text-rose-600 font-bold">
                        {product.name}
                    </CardTitle>
                    <div className="flex justify-center mt-1">
                        <div className="h-0.5 w-12 bg-rose-100 rounded-full" />
                    </div>
                </CardHeader>

                <CardContent className="text-center flex-grow">
                    <p className="text-rose-400 text-sm italic font-light">
                        {product.description || "Hecho con amor y los mejores ingredientes."}
                    </p>
                    <div className="mt-4 text-2xl font-['Dancing_Script'] font-bold text-rose-800">
                        ${product.price}
                    </div>
                </CardContent>

                <CardFooter className="pb-6 px-6">
                    <Button
                        onClick={() => addCartItem(product)}
                        className="w-full bg-rose-500 hover:bg-rose-600 text-white rounded-full py-6 shadow-lg shadow-rose-200 font-['Montserrat'] font-bold uppercase tracking-widest text-xs"
                    >
                        <ShoppingBag className="mr-2 h-4 w-4" /> ¡Lo quiero!
                    </Button>
                </CardFooter>
            </Card>
        );
    }

    // Default / Fast Food
    return (
        <Card className="bg-card border-2 border-primary/50 hover:border-primary shadow-lg hover:shadow-primary/20 transition-all duration-300 flex flex-col h-full text-card-foreground overflow-hidden group">
            <div className="relative h-48 overflow-hidden">
                <img
                    src={urlFor(product.image).width(400).height(300).url()}
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent opacity-80" />
            </div>

            <CardHeader className="relative -mt-12 pb-2 z-10">
                <div className="flex justify-between items-end">
                    <CardTitle className="font-['Bebas_Neue'] text-3xl tracking-wide text-primary">
                        {product.name}
                    </CardTitle>
                    <span className="bg-primary text-primary-foreground px-2 py-1 rounded font-bold text-sm shadow-md">
                        ${product.price}
                    </span>
                </div>
            </CardHeader>

            <CardContent className="flex-grow pt-0">
                {product.description && (
                    <Accordion type="single" collapsible className="w-full border-none">
                        <AccordionItem value="ingredients" className="border-none">
                            <AccordionTrigger className="text-primary/80 hover:text-primary py-1 text-xs uppercase tracking-wider font-bold">
                                Ver Detalles
                            </AccordionTrigger>
                            <AccordionContent className="text-muted-foreground text-xs italic pl-2 border-l-2 border-primary/50">
                                {product.description}
                            </AccordionContent>
                        </AccordionItem>
                    </Accordion>
                )}
            </CardContent>

            <CardFooter className="pt-2">
                <Button
                    onClick={() => addCartItem(product)}
                    className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-bold uppercase tracking-widest"
                >
                    <Plus className="mr-2 h-4 w-4" /> Agregar
                </Button>
            </CardFooter>
        </Card>
    );
}