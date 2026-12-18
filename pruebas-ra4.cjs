const fs=require('fs'), path=require('path'), vm=require('vm'), assert=require('assert/strict');
const root=__dirname;
const memory=new Map();
const events=[];
const ctx={window:undefined,console,crypto:require('crypto').webcrypto,TextEncoder,Date,Math,JSON,Array,Map,Set,Promise,btoa,unescape,encodeURIComponent,setTimeout:(fn)=>setImmediate(fn),localStorage:{getItem:k=>memory.get(k)??null,setItem:(k,v)=>memory.set(k,String(v))},document:{dispatchEvent:e=>events.push(e.type)},CustomEvent:class{constructor(type){this.type=type}},addEventListener:()=>{},removeEventListener:()=>{}};
ctx.window=ctx;vm.createContext(ctx);
ctx.MUCHIC_CONFIG={};ctx.createClient=()=>{throw new Error('sin supabase en pruebas')};
for(const file of ['catalogo','carrito','validaciones','api'])vm.runInContext(fs.readFileSync(path.join(root,'src/lib',file+'.js'),'utf8').replace(/^import .*$/m,'const createClient=window.createClient;'),ctx,{filename:file});
const C=ctx.MuchicCatalogo,K=ctx.MuchicCarrito,V=ctx.Validaciones,A=ctx.MuchicAPI;
const rows=[];
async function test(name,fn){try{const d=await fn();rows.push({prueba:name,estado:'Cumple',detalle:d||''})}catch(e){rows.push({prueba:name,estado:'No cumple',detalle:e.message});}}
(async()=>{
await test('Imágenes WebP en catálogo y HTML',()=>{for(const p of C.productos){assert(p.img.endsWith('.webp'));assert(fs.existsSync(path.join(root,'public',p.img)));const data=fs.readFileSync(path.join(root,'public',p.img));assert(data.toString('ascii',8,12)==='WEBP');}return '3 archivos WebP existentes y referenciados';});
await test('Precios originales',()=>{assert.equal(C.precioUnitario('natural',1),12);assert.equal(C.precioUnitario('gasificada',1),15);assert.equal(C.precioUnitario('dispensador',1),25);return 'S/ 12, 15 y 25';});
await test('Descuento por volumen',()=>{assert.equal(C.precioUnitario('natural',9),12);assert.equal(C.precioUnitario('natural',10),11);assert.equal(C.precioUnitario('natural',30),10);return 'S/ 12, 11 y 10 según tramo';});
await test('Carrito y fotos compartidas',()=>{K.agregar('natural',10);K.agregar('gasificada');assert.equal(K.cantidadTotal(),11);assert.equal(K.total(),125);assert(K.detalle().every(i=>i.img.endsWith('.webp')));assert(events.includes('carrito:cambio'));return '11 unidades, S/ 125 y evento carrito:cambio';});
await test('Edición del carrito',()=>{K.cambiarCantidad('natural',2);assert.equal(K.total(),39);K.quitar('gasificada');assert.equal(K.total(),24);return 'Total S/ 24 tras quitar gasificada';});
await test('Validación DNI y celular',()=>{assert.equal(V.dni('45871236'),'');assert(V.dni('4587123'));assert.equal(V.telefono('987654321'),'');assert(V.telefono('887654321'));return 'Datos correctos aceptados; incorrectos rechazados';});
await test('Correo y contraseña',()=>{assert.equal(V.correo('demo@example.test'),'');assert(V.correo('demo@'));assert.equal(V.clave('Muchic2026'),'');assert(V.clave('abc'));return 'Casos válidos e inválidos evaluados';});
await test('RUC y tarjeta',()=>{assert.equal(V.ruc('20131312955'),'');assert(V.ruc('20131312950'));assert.equal(V.tarjeta('4242424242424242'),'');assert(V.tarjeta('4242424242424241'));return 'Verificadores válidos e inválidos';});
await test('Registro e inicio de sesión local',async()=>{assert.equal(A.modo,'local');let r=await A.registrar({nombre:'Ana Soto Rojas',telefono:'987654321',correo:'demo@example.test',clave:'Muchic2026'});assert.equal(r.usuario.nombre,'Ana Soto Rojas');await A.cerrarSesion();await assert.rejects(A.iniciarSesion('demo@example.test','incorrecta'));let u=await A.iniciarSesion('demo@example.test','Muchic2026');assert.equal(u.correo,'demo@example.test');return 'Registro, cierre, rechazo de clave errónea y acceso correcto';});
await test('Pago simulado y rechazo',async()=>{await assert.rejects(A.procesarPago({medio:'tarjeta',monto:24,numeroTarjeta:'4000000000000002'}));const r=await A.procesarPago({medio:'tarjeta',monto:24,numeroTarjeta:'4242424242424242'});assert.equal(r.ultimos4,'4242');return 'Tarjeta de prueba rechazada y aprobada; últimos 4 dígitos';});
await test('Persistencia e historial local',async()=>{const pedido=await A.crearPedido({items:K.detalle(),total:24,entrega:{nombre:'Ana Soto Rojas'},pago:{medio:'yape',referencia:'TEST',ultimos4:null}});const history=await A.listarPedidos();assert.equal(history.length,1);assert.equal(history[0].codigo,pedido.codigo);K.vaciar();assert.equal(K.total(),0);return '1 pedido guardado; carrito vacío';});
for(const r of rows)console.log(r.estado+' | '+r.prueba+' | '+r.detalle);
console.log('Resultado: '+rows.filter(r=>r.estado==='Cumple').length+'/'+rows.length);
fs.writeFileSync(path.join(root,'resultados-pruebas-logica.json'),JSON.stringify(rows,null,2));
if(rows.some(r=>r.estado!=='Cumple'))process.exitCode=1;
})();
