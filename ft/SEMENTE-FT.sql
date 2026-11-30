-- FT: põe os passeios, preços e ajustes do Roberto na sala "ft" (uma vez só).
-- O app ligado no banco nasce vazio e lê o catálogo daqui. Rode em DUAS vezes.

-- ===== RODADA 1: rode só esta linha, espere 5 segundos =====
select net.http_get('https://raw.githubusercontent.com/Eugeniofim/app-guia/main/ft/seed-ft.json') as pedido;

-- ===== RODADA 2: rode do "update" até o fim =====
update ft.appstate set data = r.j, updated_at = now()
from (select content::jsonb as j from net._http_response
      where status_code = 200 and content like '{"tours":%'
        and (case when content like '{"tours":%' then content::jsonb -> 'settings' ->> 'negocio' end) = 'FT Travel & Experiences'
      order by id desc limit 1) r
where ft.appstate.id = 1 and coalesce(jsonb_array_length(ft.appstate.data -> 'tours'), 0) = 0;

-- aviso por e-mail ao Roberto (reserva e pedido novos) — refaz se faltar
drop trigger if exists aviso_novo on ft.bookings;
create trigger aviso_novo after insert on ft.bookings for each row execute function public.aviso_novo();
drop trigger if exists aviso_novo on ft.itens;
create trigger aviso_novo after insert on ft.itens for each row when (new.colecao = 'pedidos') execute function public.aviso_novo();

select jsonb_array_length(data -> 'tours') as passeios, data -> 'settings' ->> 'admEmail' as email_aviso,
       (select string_agg(event_object_table, ', ') from information_schema.triggers
         where trigger_schema = 'ft' and trigger_name = 'aviso_novo') as avisos
from ft.appstate where id = 1;
