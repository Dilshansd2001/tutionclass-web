const SUPABASE_URL = window.SUPABASE_URL || 'https://gneodsyyqprexnqyyula.supabase.co';
const SUPABASE_ANON_KEY = window.SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImduZW9kc3l5cXByZXhucXl5dWxhIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzQxNjY1MzYsImV4cCI6MjA4OTc0MjUzNn0.RWI_n7Hcixj9g0kAqJOBZO0JWL1F7XPq__7kVyBJy-I';

function getSupabase() {
    if (window.supabase) {
        return window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
    }
    throw new Error('Supabase SDK not loaded');
}

async function supabaseQuery(table, options = {}) {
    const sb = getSupabase();
    let query = sb.from(table).select(options.select || '*');
    
    if (options.eq) {
        for (const [key, value] of Object.entries(options.eq)) {
            query = query.eq(key, value);
        }
    }
    
    if (options.order) {
        query = query.order(options.order.column || 'created_at', { ascending: options.order.ascending !== false });
    }
    
    if (options.limit) {
        query = query.limit(options.limit);
    }
    
    const { data, error } = await query;
    
    if (error) {
        console.error(`Error fetching ${table}:`, error);
        throw error;
    }
    
    return data;
}

async function supabaseInsert(table, data) {
    const sb = getSupabase();
    const { data: result, error } = await sb
        .from(table)
        .insert(data)
        .select()
        .single();
    
    if (error) {
        console.error(`Error inserting to ${table}:`, error);
        throw error;
    }
    
    return result;
}

async function supabaseUpdate(table, id, data) {
    const sb = getSupabase();
    const { data: result, error } = await sb
        .from(table)
        .update(data)
        .eq('id', id)
        .select()
        .single();
    
    if (error) {
        console.error(`Error updating ${table}:`, error);
        throw error;
    }
    
    return result;
}

async function supabaseDelete(table, id) {
    const sb = getSupabase();
    const { error } = await sb
        .from(table)
        .delete()
        .eq('id', id);
    
    if (error) {
        console.error(`Error deleting from ${table}:`, error);
        throw error;
    }
}

async function supabaseUpload(bucket, path, file) {
    const sb = getSupabase();
    const { data, error } = await sb
        .storage
        .from(bucket)
        .upload(path, file);
    
    if (error) {
        console.error('Error uploading file:', error);
        throw error;
    }
    
    return data;
}

function supabaseGetPublicUrl(bucket, path) {
    const sb = getSupabase();
    const { data } = sb
        .storage
        .from(bucket)
        .getPublicUrl(path);
    
    return data.publicUrl;
}
