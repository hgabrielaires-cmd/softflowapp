export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.1"
  }
  public: {
    Tables: {
      asaas_config: {
        Row: {
          ambiente: string
          ativo: boolean
          created_at: string | null
          filial_id: string
          id: string
          token: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          ambiente?: string
          ativo?: boolean
          created_at?: string | null
          filial_id: string
          id?: string
          token: string
          updated_at?: string | null
        }
        Update: {
          ambiente?: string
          ativo?: boolean
          created_at?: string | null
          filial_id?: string
          id?: string
          token?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "asaas_config_filial_id_fkey"
            columns: ["filial_id"]
            isOneToOne: true
            referencedRelation: "filiais"
            referencedColumns: ["id"]
          },
        ]
      }
      asaas_webhook_events: {
        Row: {
          event_id: string
          event_type: string
          id: string
          payload: Json | null
          processed_at: string | null
        }
        ComputedFields: never
        Insert: {
          event_id: string
          event_type: string
          id?: string
          payload?: Json | null
          processed_at?: string | null
        }
        Update: {
          event_id?: string
          event_type?: string
          id?: string
          payload?: Json | null
          processed_at?: string | null
        }
        Relationships: []
      }
      atendente_presenca: {
        Row: {
          last_heartbeat: string | null
          status: string
          updated_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          last_heartbeat?: string | null
          status?: string
          updated_at?: string | null
          user_id: string
        }
        Update: {
          last_heartbeat?: string | null
          status?: string
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      audit_logs: {
        Row: {
          action: string
          created_at: string
          details: Json | null
          entity_id: string | null
          entity_type: string
          id: string
          ip_address: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          action: string
          created_at?: string
          details?: Json | null
          entity_id?: string | null
          entity_type: string
          id?: string
          ip_address?: string | null
          user_id?: string | null
        }
        Update: {
          action?: string
          created_at?: string
          details?: Json | null
          entity_id?: string | null
          entity_type?: string
          id?: string
          ip_address?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      automacoes: {
        Row: {
          acao_config: NonNullable<Json>
          acao_tipo: string
          ativo: boolean
          created_at: string
          descricao: string | null
          gatilho_config: NonNullable<Json>
          gatilho_tipo: string
          id: string
          lembrete_ativo: boolean
          lembrete_intervalo_horas: number | null
          lembrete_maximo: number | null
          nome: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          acao_config?: NonNullable<Json>
          acao_tipo: string
          ativo?: boolean
          created_at?: string
          descricao?: string | null
          gatilho_config?: NonNullable<Json>
          gatilho_tipo: string
          id?: string
          lembrete_ativo?: boolean
          lembrete_intervalo_horas?: number | null
          lembrete_maximo?: number | null
          nome: string
          updated_at?: string
        }
        Update: {
          acao_config?: NonNullable<Json>
          acao_tipo?: string
          ativo?: boolean
          created_at?: string
          descricao?: string | null
          gatilho_config?: NonNullable<Json>
          gatilho_tipo?: string
          id?: string
          lembrete_ativo?: boolean
          lembrete_intervalo_horas?: number | null
          lembrete_maximo?: number | null
          nome?: string
          updated_at?: string
        }
        Relationships: []
      }
      automacoes_log: {
        Row: {
          automacao_id: string
          canal: string
          detalhes: NonNullable<Json>
          executado_em: string
          id: string
          nivel: number
          referencia_id: string
          referencia_tipo: string
        }
        ComputedFields: never
        Insert: {
          automacao_id: string
          canal: string
          detalhes?: NonNullable<Json>
          executado_em?: string
          id?: string
          nivel?: number
          referencia_id: string
          referencia_tipo: string
        }
        Update: {
          automacao_id?: string
          canal?: string
          detalhes?: NonNullable<Json>
          executado_em?: string
          id?: string
          nivel?: number
          referencia_id?: string
          referencia_tipo?: string
        }
        Relationships: [
          {
            foreignKeyName: "automacoes_log_automacao_id_fkey"
            columns: ["automacao_id"]
            isOneToOne: false
            referencedRelation: "automacoes"
            referencedColumns: ["id"]
          },
        ]
      }
      chat_bot_fluxo: {
        Row: {
          ativo: boolean | null
          campo_destino: string | null
          created_at: string | null
          filial_id: string | null
          id: string
          opcoes: Json | null
          ordem: number
          pergunta: string
          tipo: string | null
        }
        ComputedFields: never
        Insert: {
          ativo?: boolean | null
          campo_destino?: string | null
          created_at?: string | null
          filial_id?: string | null
          id?: string
          opcoes?: Json | null
          ordem: number
          pergunta: string
          tipo?: string | null
        }
        Update: {
          ativo?: boolean | null
          campo_destino?: string | null
          created_at?: string | null
          filial_id?: string | null
          id?: string
          opcoes?: Json | null
          ordem?: number
          pergunta?: string
          tipo?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "chat_bot_fluxo_filial_id_fkey"
            columns: ["filial_id"]
            isOneToOne: false
            referencedRelation: "filiais"
            referencedColumns: ["id"]
          },
        ]
      }
      chat_configuracoes: {
        Row: {
          ativo: boolean | null
          created_at: string | null
          dias_semana: number[] | null
          distribuicao_tipo: string | null
          filial_id: string | null
          horario_fim: string | null
          horario_inicio: string | null
          horarios_por_dia: Json | null
          id: string
          max_conversas_por_atendente: number | null
          mensagem_aguardando: string | null
          mensagem_boas_vindas: string | null
          mensagem_encerramento: string | null
          mensagem_fora_horario: string | null
          mensagem_nps: string | null
          mensagem_plantao: string | null
          tempo_espera_estimado: string | null
        }
        ComputedFields: never
        Insert: {
          ativo?: boolean | null
          created_at?: string | null
          dias_semana?: number[] | null
          distribuicao_tipo?: string | null
          filial_id?: string | null
          horario_fim?: string | null
          horario_inicio?: string | null
          horarios_por_dia?: Json | null
          id?: string
          max_conversas_por_atendente?: number | null
          mensagem_aguardando?: string | null
          mensagem_boas_vindas?: string | null
          mensagem_encerramento?: string | null
          mensagem_fora_horario?: string | null
          mensagem_nps?: string | null
          mensagem_plantao?: string | null
          tempo_espera_estimado?: string | null
        }
        Update: {
          ativo?: boolean | null
          created_at?: string | null
          dias_semana?: number[] | null
          distribuicao_tipo?: string | null
          filial_id?: string | null
          horario_fim?: string | null
          horario_inicio?: string | null
          horarios_por_dia?: Json | null
          id?: string
          max_conversas_por_atendente?: number | null
          mensagem_aguardando?: string | null
          mensagem_boas_vindas?: string | null
          mensagem_encerramento?: string | null
          mensagem_fora_horario?: string | null
          mensagem_nps?: string | null
          mensagem_plantao?: string | null
          tempo_espera_estimado?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "chat_configuracoes_filial_id_fkey"
            columns: ["filial_id"]
            isOneToOne: false
            referencedRelation: "filiais"
            referencedColumns: ["id"]
          },
        ]
      }
      chat_conversa_atendentes: {
        Row: {
          conversa_id: string
          convidado_por: string | null
          entrou_em: string | null
          id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          conversa_id: string
          convidado_por?: string | null
          entrou_em?: string | null
          id?: string
          user_id: string
        }
        Update: {
          conversa_id?: string
          convidado_por?: string | null
          entrou_em?: string | null
          id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "chat_conversa_atendentes_conversa_id_fkey"
            columns: ["conversa_id"]
            isOneToOne: false
            referencedRelation: "chat_conversas"
            referencedColumns: ["id"]
          },
        ]
      }
      chat_conversas: {
        Row: {
          atendente_id: string | null
          atendimento_iniciado_em: string | null
          bot_estado: Json | null
          canal: string | null
          canal_instancia: string | null
          cliente_id: string | null
          contato_id: string | null
          created_at: string | null
          encerrado_em: string | null
          excluido_em: string | null
          excluido_motivo: string | null
          excluido_por: string | null
          filial_id: string | null
          id: string
          iniciado_em: string | null
          meta_phone_number_id: string | null
          nome_cliente: string | null
          nome_whatsapp: string | null
          nps_comentario: string | null
          nps_enviado: boolean | null
          nps_nota: number | null
          numero_cliente: string
          protocolo: string | null
          setor_id: string | null
          status: string | null
          tags: string[] | null
          tempo_atendimento_segundos: number | null
          tempo_espera_segundos: number | null
          ticket_id: string | null
          titulo_atendimento: string | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          atendente_id?: string | null
          atendimento_iniciado_em?: string | null
          bot_estado?: Json | null
          canal?: string | null
          canal_instancia?: string | null
          cliente_id?: string | null
          contato_id?: string | null
          created_at?: string | null
          encerrado_em?: string | null
          excluido_em?: string | null
          excluido_motivo?: string | null
          excluido_por?: string | null
          filial_id?: string | null
          id?: string
          iniciado_em?: string | null
          meta_phone_number_id?: string | null
          nome_cliente?: string | null
          nome_whatsapp?: string | null
          nps_comentario?: string | null
          nps_enviado?: boolean | null
          nps_nota?: number | null
          numero_cliente: string
          protocolo?: string | null
          setor_id?: string | null
          status?: string | null
          tags?: string[] | null
          tempo_atendimento_segundos?: number | null
          tempo_espera_segundos?: number | null
          ticket_id?: string | null
          titulo_atendimento?: string | null
          updated_at?: string | null
        }
        Update: {
          atendente_id?: string | null
          atendimento_iniciado_em?: string | null
          bot_estado?: Json | null
          canal?: string | null
          canal_instancia?: string | null
          cliente_id?: string | null
          contato_id?: string | null
          created_at?: string | null
          encerrado_em?: string | null
          excluido_em?: string | null
          excluido_motivo?: string | null
          excluido_por?: string | null
          filial_id?: string | null
          id?: string
          iniciado_em?: string | null
          meta_phone_number_id?: string | null
          nome_cliente?: string | null
          nome_whatsapp?: string | null
          nps_comentario?: string | null
          nps_enviado?: boolean | null
          nps_nota?: number | null
          numero_cliente?: string
          protocolo?: string | null
          setor_id?: string | null
          status?: string | null
          tags?: string[] | null
          tempo_atendimento_segundos?: number | null
          tempo_espera_segundos?: number | null
          ticket_id?: string | null
          titulo_atendimento?: string | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "chat_conversas_atendente_id_fkey"
            columns: ["atendente_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["user_id"]
          },
          {
            foreignKeyName: "chat_conversas_cliente_id_fkey"
            columns: ["cliente_id"]
            isOneToOne: false
            referencedRelation: "clientes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "chat_conversas_contato_id_fkey"
            columns: ["contato_id"]
            isOneToOne: false
            referencedRelation: "cliente_contatos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "chat_conversas_filial_id_fkey"
            columns: ["filial_id"]
            isOneToOne: false
            referencedRelation: "filiais"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "chat_conversas_setor_id_fkey"
            columns: ["setor_id"]
            isOneToOne: false
            referencedRelation: "setores"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "chat_conversas_ticket_id_fkey"
            columns: ["ticket_id"]
            isOneToOne: false
            referencedRelation: "tickets"
            referencedColumns: ["id"]
          },
        ]
      }
      chat_fila: {
        Row: {
          atribuido_a: string | null
          conversa_id: string | null
          created_at: string | null
          filial_id: string | null
          id: string
          posicao: number | null
          setor_id: string | null
          status: string | null
        }
        ComputedFields: never
        Insert: {
          atribuido_a?: string | null
          conversa_id?: string | null
          created_at?: string | null
          filial_id?: string | null
          id?: string
          posicao?: number | null
          setor_id?: string | null
          status?: string | null
        }
        Update: {
          atribuido_a?: string | null
          conversa_id?: string | null
          created_at?: string | null
          filial_id?: string | null
          id?: string
          posicao?: number | null
          setor_id?: string | null
          status?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "chat_fila_atribuido_a_fkey"
            columns: ["atribuido_a"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["user_id"]
          },
          {
            foreignKeyName: "chat_fila_conversa_id_fkey"
            columns: ["conversa_id"]
            isOneToOne: false
            referencedRelation: "chat_conversas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "chat_fila_filial_id_fkey"
            columns: ["filial_id"]
            isOneToOne: false
            referencedRelation: "filiais"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "chat_fila_setor_id_fkey"
            columns: ["setor_id"]
            isOneToOne: false
            referencedRelation: "setores"
            referencedColumns: ["id"]
          },
        ]
      }
      chat_interno_conversas: {
        Row: {
          created_at: string | null
          id: string
          nome: string | null
          tipo: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          id?: string
          nome?: string | null
          tipo?: string
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          id?: string
          nome?: string | null
          tipo?: string
          updated_at?: string | null
        }
        Relationships: []
      }
      chat_interno_leituras: {
        Row: {
          id: string
          lida_em: string | null
          mensagem_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          lida_em?: string | null
          mensagem_id: string
          user_id: string
        }
        Update: {
          id?: string
          lida_em?: string | null
          mensagem_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "chat_interno_leituras_mensagem_id_fkey"
            columns: ["mensagem_id"]
            isOneToOne: false
            referencedRelation: "chat_interno_mensagens"
            referencedColumns: ["id"]
          },
        ]
      }
      chat_interno_mensagens: {
        Row: {
          conteudo: string
          conversa_id: string
          created_at: string | null
          id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          conteudo: string
          conversa_id: string
          created_at?: string | null
          id?: string
          user_id: string
        }
        Update: {
          conteudo?: string
          conversa_id?: string
          created_at?: string | null
          id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "chat_interno_mensagens_conversa_id_fkey"
            columns: ["conversa_id"]
            isOneToOne: false
            referencedRelation: "chat_interno_conversas"
            referencedColumns: ["id"]
          },
        ]
      }
      chat_interno_participantes: {
        Row: {
          conversa_id: string
          created_at: string | null
          id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          conversa_id: string
          created_at?: string | null
          id?: string
          user_id: string
        }
        Update: {
          conversa_id?: string
          created_at?: string | null
          id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "chat_interno_participantes_conversa_id_fkey"
            columns: ["conversa_id"]
            isOneToOne: false
            referencedRelation: "chat_interno_conversas"
            referencedColumns: ["id"]
          },
        ]
      }
      chat_mensagens: {
        Row: {
          atendente_id: string | null
          conteudo: string | null
          conversa_id: string | null
          created_at: string | null
          evolution_message_id: string | null
          id: string
          lida: boolean | null
          media_nome: string | null
          media_tipo: string | null
          media_url: string | null
          remetente: string | null
          tipo: string | null
        }
        ComputedFields: never
        Insert: {
          atendente_id?: string | null
          conteudo?: string | null
          conversa_id?: string | null
          created_at?: string | null
          evolution_message_id?: string | null
          id?: string
          lida?: boolean | null
          media_nome?: string | null
          media_tipo?: string | null
          media_url?: string | null
          remetente?: string | null
          tipo?: string | null
        }
        Update: {
          atendente_id?: string | null
          conteudo?: string | null
          conversa_id?: string | null
          created_at?: string | null
          evolution_message_id?: string | null
          id?: string
          lida?: boolean | null
          media_nome?: string | null
          media_tipo?: string | null
          media_url?: string | null
          remetente?: string | null
          tipo?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "chat_mensagens_atendente_id_fkey"
            columns: ["atendente_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["user_id"]
          },
          {
            foreignKeyName: "chat_mensagens_conversa_id_fkey"
            columns: ["conversa_id"]
            isOneToOne: false
            referencedRelation: "chat_conversas"
            referencedColumns: ["id"]
          },
        ]
      }
      chat_respostas_rapidas: {
        Row: {
          atalho: string
          ativo: boolean | null
          conteudo: string
          created_at: string | null
          filial_id: string | null
          id: string
          setor_id: string | null
        }
        ComputedFields: never
        Insert: {
          atalho: string
          ativo?: boolean | null
          conteudo: string
          created_at?: string | null
          filial_id?: string | null
          id?: string
          setor_id?: string | null
        }
        Update: {
          atalho?: string
          ativo?: boolean | null
          conteudo?: string
          created_at?: string | null
          filial_id?: string | null
          id?: string
          setor_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "chat_respostas_rapidas_filial_id_fkey"
            columns: ["filial_id"]
            isOneToOne: false
            referencedRelation: "filiais"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "chat_respostas_rapidas_setor_id_fkey"
            columns: ["setor_id"]
            isOneToOne: false
            referencedRelation: "setores"
            referencedColumns: ["id"]
          },
        ]
      }
      cliente_contatos: {
        Row: {
          ativo: boolean
          cargo: string | null
          cliente_id: string
          created_at: string
          decisor: boolean
          email: string | null
          id: string
          nome: string
          telefone: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          ativo?: boolean
          cargo?: string | null
          cliente_id: string
          created_at?: string
          decisor?: boolean
          email?: string | null
          id?: string
          nome: string
          telefone?: string | null
          updated_at?: string
        }
        Update: {
          ativo?: boolean
          cargo?: string | null
          cliente_id?: string
          created_at?: string
          decisor?: boolean
          email?: string | null
          id?: string
          nome?: string
          telefone?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "cliente_contatos_cliente_id_fkey"
            columns: ["cliente_id"]
            isOneToOne: false
            referencedRelation: "clientes"
            referencedColumns: ["id"]
          },
        ]
      }
      cliente_documentos: {
        Row: {
          cliente_id: string
          criado_em: string | null
          descricao: string | null
          id: string
          nome: string
          url: string
        }
        ComputedFields: never
        Insert: {
          cliente_id: string
          criado_em?: string | null
          descricao?: string | null
          id?: string
          nome: string
          url: string
        }
        Update: {
          cliente_id?: string
          criado_em?: string | null
          descricao?: string | null
          id?: string
          nome?: string
          url?: string
        }
        Relationships: [
          {
            foreignKeyName: "cliente_documentos_cliente_id_fkey"
            columns: ["cliente_id"]
            isOneToOne: false
            referencedRelation: "clientes"
            referencedColumns: ["id"]
          },
        ]
      }
      clientes: {
        Row: {
          apelido: string | null
          ativo: boolean
          atualizado_por: string | null
          bairro: string | null
          cep: string | null
          cidade: string | null
          cnpj_cpf: string
          complemento: string | null
          contato_nome: string | null
          created_at: string
          criado_por: string | null
          email: string | null
          filial_id: string | null
          id: string
          inscricao_estadual: string | null
          logradouro: string | null
          nome_fantasia: string
          numero: string | null
          razao_social: string | null
          responsavel_nome: string | null
          status_financeiro: string
          telefone: string | null
          uf: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          apelido?: string | null
          ativo?: boolean
          atualizado_por?: string | null
          bairro?: string | null
          cep?: string | null
          cidade?: string | null
          cnpj_cpf: string
          complemento?: string | null
          contato_nome?: string | null
          created_at?: string
          criado_por?: string | null
          email?: string | null
          filial_id?: string | null
          id?: string
          inscricao_estadual?: string | null
          logradouro?: string | null
          nome_fantasia: string
          numero?: string | null
          razao_social?: string | null
          responsavel_nome?: string | null
          status_financeiro?: string
          telefone?: string | null
          uf?: string | null
          updated_at?: string
        }
        Update: {
          apelido?: string | null
          ativo?: boolean
          atualizado_por?: string | null
          bairro?: string | null
          cep?: string | null
          cidade?: string | null
          cnpj_cpf?: string
          complemento?: string | null
          contato_nome?: string | null
          created_at?: string
          criado_por?: string | null
          email?: string | null
          filial_id?: string | null
          id?: string
          inscricao_estadual?: string | null
          logradouro?: string | null
          nome_fantasia?: string
          numero?: string | null
          razao_social?: string | null
          responsavel_nome?: string | null
          status_financeiro?: string
          telefone?: string | null
          uf?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "clientes_filial_id_fkey"
            columns: ["filial_id"]
            isOneToOne: false
            referencedRelation: "filiais"
            referencedColumns: ["id"]
          },
        ]
      }
      cobranca_config: {
        Row: {
          created_at: string | null
          dias_atraso_alerta: number
          dias_atraso_suspensao: number
          dias_lembrete_1: number
          dias_lembrete_vencimento: boolean
          filial_id: string
          id: string
          regua_ativa: boolean
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          dias_atraso_alerta?: number
          dias_atraso_suspensao?: number
          dias_lembrete_1?: number
          dias_lembrete_vencimento?: boolean
          filial_id: string
          id?: string
          regua_ativa?: boolean
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          dias_atraso_alerta?: number
          dias_atraso_suspensao?: number
          dias_lembrete_1?: number
          dias_lembrete_vencimento?: boolean
          filial_id?: string
          id?: string
          regua_ativa?: boolean
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "cobranca_config_filial_id_fkey"
            columns: ["filial_id"]
            isOneToOne: true
            referencedRelation: "filiais"
            referencedColumns: ["id"]
          },
        ]
      }
      contaazul_config: {
        Row: {
          created_at: string
          filial_id: string | null
          horarios_sync: string[]
          id: string
          sync_ativo: boolean
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          filial_id?: string | null
          horarios_sync?: string[]
          id?: string
          sync_ativo?: boolean
          updated_at?: string
        }
        Update: {
          created_at?: string
          filial_id?: string | null
          horarios_sync?: string[]
          id?: string
          sync_ativo?: boolean
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "contaazul_config_filial_id_fkey"
            columns: ["filial_id"]
            isOneToOne: false
            referencedRelation: "filiais"
            referencedColumns: ["id"]
          },
        ]
      }
      contaazul_sync_log: {
        Row: {
          created_at: string
          erro: string | null
          filial_id: string | null
          id: string
          periodo_fim: string | null
          periodo_inicio: string | null
          registros_ignorados: number
          registros_importados: number
          status: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          erro?: string | null
          filial_id?: string | null
          id?: string
          periodo_fim?: string | null
          periodo_inicio?: string | null
          registros_ignorados?: number
          registros_importados?: number
          status?: string
        }
        Update: {
          created_at?: string
          erro?: string | null
          filial_id?: string | null
          id?: string
          periodo_fim?: string | null
          periodo_inicio?: string | null
          registros_ignorados?: number
          registros_importados?: number
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "contaazul_sync_log_filial_id_fkey"
            columns: ["filial_id"]
            isOneToOne: false
            referencedRelation: "filiais"
            referencedColumns: ["id"]
          },
        ]
      }
      contaazul_tokens: {
        Row: {
          access_token: string
          created_at: string
          expires_at: string | null
          filial_id: string | null
          id: string
          refresh_token: string | null
          scope: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          access_token: string
          created_at?: string
          expires_at?: string | null
          filial_id?: string | null
          id?: string
          refresh_token?: string | null
          scope?: string | null
          updated_at?: string
        }
        Update: {
          access_token?: string
          created_at?: string
          expires_at?: string | null
          filial_id?: string | null
          id?: string
          refresh_token?: string | null
          scope?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "contaazul_tokens_filial_id_fkey"
            columns: ["filial_id"]
            isOneToOne: false
            referencedRelation: "filiais"
            referencedColumns: ["id"]
          },
        ]
      }
      contract_clauses: {
        Row: {
          ativo: boolean
          conteudo_html: string
          created_at: string
          id: string
          ordem_padrao: number
          tipo: string
          titulo: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          ativo?: boolean
          conteudo_html?: string
          created_at?: string
          id?: string
          ordem_padrao?: number
          tipo?: string
          titulo: string
          updated_at?: string
        }
        Update: {
          ativo?: boolean
          conteudo_html?: string
          created_at?: string
          id?: string
          ordem_padrao?: number
          tipo?: string
          titulo?: string
          updated_at?: string
        }
        Relationships: []
      }
      contrato_financeiro_historico: {
        Row: {
          contrato_financeiro_id: string
          contrato_origem_id: string | null
          created_at: string
          dados_anteriores: Json | null
          dados_novos: Json | null
          descricao: string
          id: string
          tipo: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          contrato_financeiro_id: string
          contrato_origem_id?: string | null
          created_at?: string
          dados_anteriores?: Json | null
          dados_novos?: Json | null
          descricao: string
          id?: string
          tipo: string
          user_id?: string | null
        }
        Update: {
          contrato_financeiro_id?: string
          contrato_origem_id?: string | null
          created_at?: string
          dados_anteriores?: Json | null
          dados_novos?: Json | null
          descricao?: string
          id?: string
          tipo?: string
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "contrato_financeiro_historico_contrato_financeiro_id_fkey"
            columns: ["contrato_financeiro_id"]
            isOneToOne: false
            referencedRelation: "contratos_financeiros"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "contrato_financeiro_historico_contrato_origem_id_fkey"
            columns: ["contrato_origem_id"]
            isOneToOne: false
            referencedRelation: "contratos"
            referencedColumns: ["id"]
          },
        ]
      }
      contrato_financeiro_modulos: {
        Row: {
          ativo: boolean
          contrato_financeiro_id: string
          contrato_origem_id: string | null
          created_at: string
          data_inicio: string
          id: string
          nome: string
          valor_mensal: number
        }
        ComputedFields: never
        Insert: {
          ativo?: boolean
          contrato_financeiro_id: string
          contrato_origem_id?: string | null
          created_at?: string
          data_inicio?: string
          id?: string
          nome: string
          valor_mensal?: number
        }
        Update: {
          ativo?: boolean
          contrato_financeiro_id?: string
          contrato_origem_id?: string | null
          created_at?: string
          data_inicio?: string
          id?: string
          nome?: string
          valor_mensal?: number
        }
        Relationships: [
          {
            foreignKeyName: "contrato_financeiro_modulos_contrato_financeiro_id_fkey"
            columns: ["contrato_financeiro_id"]
            isOneToOne: false
            referencedRelation: "contratos_financeiros"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "contrato_financeiro_modulos_contrato_origem_id_fkey"
            columns: ["contrato_origem_id"]
            isOneToOne: false
            referencedRelation: "contratos"
            referencedColumns: ["id"]
          },
        ]
      }
      contrato_financeiro_oas: {
        Row: {
          ano_referencia: number
          contrato_financeiro_id: string
          contrato_oa_id: string | null
          created_at: string
          descricao: string
          faturada: boolean
          id: string
          mes_referencia: number
          observacoes: string | null
          valor: number
        }
        ComputedFields: never
        Insert: {
          ano_referencia: number
          contrato_financeiro_id: string
          contrato_oa_id?: string | null
          created_at?: string
          descricao: string
          faturada?: boolean
          id?: string
          mes_referencia: number
          observacoes?: string | null
          valor?: number
        }
        Update: {
          ano_referencia?: number
          contrato_financeiro_id?: string
          contrato_oa_id?: string | null
          created_at?: string
          descricao?: string
          faturada?: boolean
          id?: string
          mes_referencia?: number
          observacoes?: string | null
          valor?: number
        }
        Relationships: [
          {
            foreignKeyName: "contrato_financeiro_oas_contrato_financeiro_id_fkey"
            columns: ["contrato_financeiro_id"]
            isOneToOne: false
            referencedRelation: "contratos_financeiros"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "contrato_financeiro_oas_contrato_oa_id_fkey"
            columns: ["contrato_oa_id"]
            isOneToOne: false
            referencedRelation: "contratos"
            referencedColumns: ["id"]
          },
        ]
      }
      contratos: {
        Row: {
          cliente_id: string
          contrato_origem_id: string | null
          created_at: string
          id: string
          numero_exibicao: string
          numero_registro: number
          pdf_url: string | null
          pedido_id: string | null
          plano_id: string | null
          segmento_id: string | null
          status: string
          status_geracao: string | null
          tipo: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          cliente_id: string
          contrato_origem_id?: string | null
          created_at?: string
          id?: string
          numero_exibicao?: string
          numero_registro?: number
          pdf_url?: string | null
          pedido_id?: string | null
          plano_id?: string | null
          segmento_id?: string | null
          status?: string
          status_geracao?: string | null
          tipo?: string
          updated_at?: string
        }
        Update: {
          cliente_id?: string
          contrato_origem_id?: string | null
          created_at?: string
          id?: string
          numero_exibicao?: string
          numero_registro?: number
          pdf_url?: string | null
          pedido_id?: string | null
          plano_id?: string | null
          segmento_id?: string | null
          status?: string
          status_geracao?: string | null
          tipo?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "contratos_cliente_id_fkey"
            columns: ["cliente_id"]
            isOneToOne: false
            referencedRelation: "clientes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "contratos_pedido_id_fkey"
            columns: ["pedido_id"]
            isOneToOne: false
            referencedRelation: "pedidos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "contratos_plano_id_fkey"
            columns: ["plano_id"]
            isOneToOne: false
            referencedRelation: "planos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "contratos_segmento_id_fkey"
            columns: ["segmento_id"]
            isOneToOne: false
            referencedRelation: "segmentos"
            referencedColumns: ["id"]
          },
        ]
      }
      contratos_cancelados: {
        Row: {
          cancelado_em: string
          cancelado_por: string
          cliente_id: string
          cliente_nome: string | null
          contrato_base_id: string | null
          contrato_base_numero: string | null
          contrato_id: string
          contrato_numero: string
          contrato_tipo: string
          created_at: string
          filial_id: string | null
          id: string
          motivo: string | null
          plano_nome: string | null
          tipo_pedido: string | null
        }
        ComputedFields: never
        Insert: {
          cancelado_em?: string
          cancelado_por: string
          cliente_id: string
          cliente_nome?: string | null
          contrato_base_id?: string | null
          contrato_base_numero?: string | null
          contrato_id: string
          contrato_numero: string
          contrato_tipo: string
          created_at?: string
          filial_id?: string | null
          id?: string
          motivo?: string | null
          plano_nome?: string | null
          tipo_pedido?: string | null
        }
        Update: {
          cancelado_em?: string
          cancelado_por?: string
          cliente_id?: string
          cliente_nome?: string | null
          contrato_base_id?: string | null
          contrato_base_numero?: string | null
          contrato_id?: string
          contrato_numero?: string
          contrato_tipo?: string
          created_at?: string
          filial_id?: string | null
          id?: string
          motivo?: string | null
          plano_nome?: string | null
          tipo_pedido?: string | null
        }
        Relationships: []
      }
      contratos_financeiros: {
        Row: {
          asaas_customer_id: string | null
          asaas_subscription_id: string | null
          cliente_id: string
          contrato_base_id: string | null
          contrato_id: string
          created_at: string
          data_inicio: string
          dia_vencimento: number
          email_cobranca: string | null
          filial_id: string | null
          forma_pagamento: string
          id: string
          implantacao_ja_cobrada: boolean
          observacoes: string | null
          parcelas_implantacao: number
          parcelas_pagas: number
          pedido_id: string | null
          plano_id: string | null
          status: string
          tipo: string
          updated_at: string
          valor_implantacao: number
          valor_mensalidade: number
          whatsapp_cobranca: string | null
        }
        ComputedFields: never
        Insert: {
          asaas_customer_id?: string | null
          asaas_subscription_id?: string | null
          cliente_id: string
          contrato_base_id?: string | null
          contrato_id: string
          created_at?: string
          data_inicio?: string
          dia_vencimento?: number
          email_cobranca?: string | null
          filial_id?: string | null
          forma_pagamento?: string
          id?: string
          implantacao_ja_cobrada?: boolean
          observacoes?: string | null
          parcelas_implantacao?: number
          parcelas_pagas?: number
          pedido_id?: string | null
          plano_id?: string | null
          status?: string
          tipo?: string
          updated_at?: string
          valor_implantacao?: number
          valor_mensalidade?: number
          whatsapp_cobranca?: string | null
        }
        Update: {
          asaas_customer_id?: string | null
          asaas_subscription_id?: string | null
          cliente_id?: string
          contrato_base_id?: string | null
          contrato_id?: string
          created_at?: string
          data_inicio?: string
          dia_vencimento?: number
          email_cobranca?: string | null
          filial_id?: string | null
          forma_pagamento?: string
          id?: string
          implantacao_ja_cobrada?: boolean
          observacoes?: string | null
          parcelas_implantacao?: number
          parcelas_pagas?: number
          pedido_id?: string | null
          plano_id?: string | null
          status?: string
          tipo?: string
          updated_at?: string
          valor_implantacao?: number
          valor_mensalidade?: number
          whatsapp_cobranca?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "contratos_financeiros_cliente_id_fkey"
            columns: ["cliente_id"]
            isOneToOne: false
            referencedRelation: "clientes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "contratos_financeiros_contrato_base_id_fkey"
            columns: ["contrato_base_id"]
            isOneToOne: false
            referencedRelation: "contratos_financeiros"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "contratos_financeiros_contrato_id_fkey"
            columns: ["contrato_id"]
            isOneToOne: true
            referencedRelation: "contratos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "contratos_financeiros_filial_id_fkey"
            columns: ["filial_id"]
            isOneToOne: false
            referencedRelation: "filiais"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "contratos_financeiros_pedido_id_fkey"
            columns: ["pedido_id"]
            isOneToOne: false
            referencedRelation: "pedidos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "contratos_financeiros_plano_id_fkey"
            columns: ["plano_id"]
            isOneToOne: false
            referencedRelation: "planos"
            referencedColumns: ["id"]
          },
        ]
      }
      contratos_vendedor_lembretes: {
        Row: {
          cliente_nome: string
          contrato_id: string
          contrato_numero: string
          created_at: string
          decisor_nome: string
          enviado_em: string
          id: string
          lembrete_24h_em: string | null
          lembrete_24h_enviado: boolean
          sign_url: string | null
          vendedor_user_id: string
        }
        ComputedFields: never
        Insert: {
          cliente_nome: string
          contrato_id: string
          contrato_numero: string
          created_at?: string
          decisor_nome: string
          enviado_em?: string
          id?: string
          lembrete_24h_em?: string | null
          lembrete_24h_enviado?: boolean
          sign_url?: string | null
          vendedor_user_id: string
        }
        Update: {
          cliente_nome?: string
          contrato_id?: string
          contrato_numero?: string
          created_at?: string
          decisor_nome?: string
          enviado_em?: string
          id?: string
          lembrete_24h_em?: string | null
          lembrete_24h_enviado?: boolean
          sign_url?: string | null
          vendedor_user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "contratos_vendedor_lembretes_contrato_id_fkey"
            columns: ["contrato_id"]
            isOneToOne: false
            referencedRelation: "contratos"
            referencedColumns: ["id"]
          },
        ]
      }
      contratos_zapsign: {
        Row: {
          contrato_id: string
          created_at: string
          id: string
          sign_url: string | null
          signers: Json | null
          status: string
          updated_at: string
          zapsign_doc_id: string | null
          zapsign_doc_token: string
        }
        ComputedFields: never
        Insert: {
          contrato_id: string
          created_at?: string
          id?: string
          sign_url?: string | null
          signers?: Json | null
          status?: string
          updated_at?: string
          zapsign_doc_id?: string | null
          zapsign_doc_token: string
        }
        Update: {
          contrato_id?: string
          created_at?: string
          id?: string
          sign_url?: string | null
          signers?: Json | null
          status?: string
          updated_at?: string
          zapsign_doc_id?: string | null
          zapsign_doc_token?: string
        }
        Relationships: [
          {
            foreignKeyName: "contratos_zapsign_contrato_id_fkey"
            columns: ["contrato_id"]
            isOneToOne: true
            referencedRelation: "contratos"
            referencedColumns: ["id"]
          },
        ]
      }
      crm_automacao_chat_config: {
        Row: {
          ativo: boolean
          created_at: string
          destinatario_user_id: string
          filial_id: string
          id: string
          setor_id: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          ativo?: boolean
          created_at?: string
          destinatario_user_id: string
          filial_id: string
          id?: string
          setor_id?: string | null
          updated_at?: string
        }
        Update: {
          ativo?: boolean
          created_at?: string
          destinatario_user_id?: string
          filial_id?: string
          id?: string
          setor_id?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "crm_automacao_chat_config_filial_id_fkey"
            columns: ["filial_id"]
            isOneToOne: true
            referencedRelation: "filiais"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "crm_automacao_chat_config_setor_id_fkey"
            columns: ["setor_id"]
            isOneToOne: false
            referencedRelation: "setores"
            referencedColumns: ["id"]
          },
        ]
      }
      crm_campanhas: {
        Row: {
          ativo: boolean
          created_at: string
          filial_id: string | null
          id: string
          nome: string
        }
        ComputedFields: never
        Insert: {
          ativo?: boolean
          created_at?: string
          filial_id?: string | null
          id?: string
          nome: string
        }
        Update: {
          ativo?: boolean
          created_at?: string
          filial_id?: string | null
          id?: string
          nome?: string
        }
        Relationships: [
          {
            foreignKeyName: "crm_campanhas_filial_id_fkey"
            columns: ["filial_id"]
            isOneToOne: false
            referencedRelation: "filiais"
            referencedColumns: ["id"]
          },
        ]
      }
      crm_campos_personalizados: {
        Row: {
          ativo: boolean
          created_at: string
          id: string
          nome: string
          obrigatorio: boolean
          opcoes: NonNullable<Json>
          ordem: number
          tipo: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          ativo?: boolean
          created_at?: string
          id?: string
          nome: string
          obrigatorio?: boolean
          opcoes?: NonNullable<Json>
          ordem?: number
          tipo?: string
          updated_at?: string
        }
        Update: {
          ativo?: boolean
          created_at?: string
          id?: string
          nome?: string
          obrigatorio?: boolean
          opcoes?: NonNullable<Json>
          ordem?: number
          tipo?: string
          updated_at?: string
        }
        Relationships: []
      }
      crm_canais: {
        Row: {
          ativo: boolean
          created_at: string
          filial_id: string | null
          id: string
          nome: string
        }
        ComputedFields: never
        Insert: {
          ativo?: boolean
          created_at?: string
          filial_id?: string | null
          id?: string
          nome: string
        }
        Update: {
          ativo?: boolean
          created_at?: string
          filial_id?: string | null
          id?: string
          nome?: string
        }
        Relationships: [
          {
            foreignKeyName: "crm_canais_filial_id_fkey"
            columns: ["filial_id"]
            isOneToOne: false
            referencedRelation: "filiais"
            referencedColumns: ["id"]
          },
        ]
      }
      crm_cargos: {
        Row: {
          ativo: boolean
          created_at: string
          id: string
          nome: string
          ordem: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          ativo?: boolean
          created_at?: string
          id?: string
          nome: string
          ordem?: number
          updated_at?: string
        }
        Update: {
          ativo?: boolean
          created_at?: string
          id?: string
          nome?: string
          ordem?: number
          updated_at?: string
        }
        Relationships: []
      }
      crm_comentarios: {
        Row: {
          anexo_nome: string | null
          anexo_url: string | null
          created_at: string
          id: string
          oportunidade_id: string
          parent_id: string | null
          prioridade: string
          texto: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          anexo_nome?: string | null
          anexo_url?: string | null
          created_at?: string
          id?: string
          oportunidade_id: string
          parent_id?: string | null
          prioridade?: string
          texto: string
          user_id: string
        }
        Update: {
          anexo_nome?: string | null
          anexo_url?: string | null
          created_at?: string
          id?: string
          oportunidade_id?: string
          parent_id?: string | null
          prioridade?: string
          texto?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "crm_comentarios_oportunidade_id_fkey"
            columns: ["oportunidade_id"]
            isOneToOne: false
            referencedRelation: "crm_oportunidades"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "crm_comentarios_parent_id_fkey"
            columns: ["parent_id"]
            isOneToOne: false
            referencedRelation: "crm_comentarios"
            referencedColumns: ["id"]
          },
        ]
      }
      crm_curtidas: {
        Row: {
          comentario_id: string
          created_at: string
          id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          comentario_id: string
          created_at?: string
          id?: string
          user_id: string
        }
        Update: {
          comentario_id?: string
          created_at?: string
          id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "crm_curtidas_comentario_id_fkey"
            columns: ["comentario_id"]
            isOneToOne: false
            referencedRelation: "crm_comentarios"
            referencedColumns: ["id"]
          },
        ]
      }
      crm_etapas: {
        Row: {
          ativo: boolean
          cor: string
          created_at: string
          funil_id: string
          id: string
          nome: string
          ordem: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          ativo?: boolean
          cor?: string
          created_at?: string
          funil_id: string
          id?: string
          nome: string
          ordem?: number
          updated_at?: string
        }
        Update: {
          ativo?: boolean
          cor?: string
          created_at?: string
          funil_id?: string
          id?: string
          nome?: string
          ordem?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "crm_etapas_funil_id_fkey"
            columns: ["funil_id"]
            isOneToOne: false
            referencedRelation: "crm_funis"
            referencedColumns: ["id"]
          },
        ]
      }
      crm_funis: {
        Row: {
          ativo: boolean
          created_at: string
          descricao: string | null
          exibe_cliente: boolean
          id: string
          nome: string
          ordem: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          ativo?: boolean
          created_at?: string
          descricao?: string | null
          exibe_cliente?: boolean
          id?: string
          nome: string
          ordem?: number
          updated_at?: string
        }
        Update: {
          ativo?: boolean
          created_at?: string
          descricao?: string | null
          exibe_cliente?: boolean
          id?: string
          nome?: string
          ordem?: number
          updated_at?: string
        }
        Relationships: []
      }
      crm_historico: {
        Row: {
          created_at: string
          descricao: string
          id: string
          oportunidade_id: string
          tipo: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          descricao: string
          id?: string
          oportunidade_id: string
          tipo?: string
          user_id?: string | null
        }
        Update: {
          created_at?: string
          descricao?: string
          id?: string
          oportunidade_id?: string
          tipo?: string
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "crm_historico_oportunidade_id_fkey"
            columns: ["oportunidade_id"]
            isOneToOne: false
            referencedRelation: "crm_oportunidades"
            referencedColumns: ["id"]
          },
        ]
      }
      crm_motivos_perda: {
        Row: {
          ativo: boolean
          created_at: string
          id: string
          nome: string
          ordem: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          ativo?: boolean
          created_at?: string
          id?: string
          nome: string
          ordem?: number
          updated_at?: string
        }
        Update: {
          ativo?: boolean
          created_at?: string
          id?: string
          nome?: string
          ordem?: number
          updated_at?: string
        }
        Relationships: []
      }
      crm_oportunidade_contatos: {
        Row: {
          cargo_id: string | null
          created_at: string
          email: string | null
          id: string
          nome: string
          oportunidade_id: string
          telefone: string
        }
        ComputedFields: never
        Insert: {
          cargo_id?: string | null
          created_at?: string
          email?: string | null
          id?: string
          nome: string
          oportunidade_id: string
          telefone: string
        }
        Update: {
          cargo_id?: string | null
          created_at?: string
          email?: string | null
          id?: string
          nome?: string
          oportunidade_id?: string
          telefone?: string
        }
        Relationships: [
          {
            foreignKeyName: "crm_oportunidade_contatos_cargo_id_fkey"
            columns: ["cargo_id"]
            isOneToOne: false
            referencedRelation: "crm_cargos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "crm_oportunidade_contatos_oportunidade_id_fkey"
            columns: ["oportunidade_id"]
            isOneToOne: false
            referencedRelation: "crm_oportunidades"
            referencedColumns: ["id"]
          },
        ]
      }
      crm_oportunidade_produtos: {
        Row: {
          created_at: string
          id: string
          oportunidade_id: string
          quantidade: number
          referencia_id: string
          tipo: string
          valor_implantacao: number
          valor_mensalidade: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          oportunidade_id: string
          quantidade?: number
          referencia_id: string
          tipo: string
          valor_implantacao?: number
          valor_mensalidade?: number
        }
        Update: {
          created_at?: string
          id?: string
          oportunidade_id?: string
          quantidade?: number
          referencia_id?: string
          tipo?: string
          valor_implantacao?: number
          valor_mensalidade?: number
        }
        Relationships: [
          {
            foreignKeyName: "crm_oportunidade_produtos_oportunidade_id_fkey"
            columns: ["oportunidade_id"]
            isOneToOne: false
            referencedRelation: "crm_oportunidades"
            referencedColumns: ["id"]
          },
        ]
      }
      crm_oportunidades: {
        Row: {
          campanha_id: string | null
          campos_personalizados: NonNullable<Json>
          canal_id: string | null
          classificacao: number
          cliente_id: string | null
          concorrente: string | null
          contato_id: string | null
          conversa_id: string | null
          created_at: string
          criado_via: string
          data_fechamento: string | null
          data_perda: string | null
          data_previsao_fechamento: string | null
          desconto_implantacao: number
          desconto_implantacao_tipo: string
          desconto_mensalidade: number
          desconto_mensalidade_tipo: string
          etapa_id: string
          etapa_perda_id: string | null
          funil_id: string
          id: string
          motivo_perda: string | null
          motivo_perda_id: string | null
          observacao_perda: string | null
          observacoes: string | null
          ordem: number
          origem: string | null
          parcelamento_implantacao: number
          pedido_id: string | null
          responsavel_id: string | null
          segmento_ids: string[] | null
          status: string
          titulo: string
          updated_at: string
          valor: number
        }
        ComputedFields: never
        Insert: {
          campanha_id?: string | null
          campos_personalizados?: NonNullable<Json>
          canal_id?: string | null
          classificacao?: number
          cliente_id?: string | null
          concorrente?: string | null
          contato_id?: string | null
          conversa_id?: string | null
          created_at?: string
          criado_via?: string
          data_fechamento?: string | null
          data_perda?: string | null
          data_previsao_fechamento?: string | null
          desconto_implantacao?: number
          desconto_implantacao_tipo?: string
          desconto_mensalidade?: number
          desconto_mensalidade_tipo?: string
          etapa_id: string
          etapa_perda_id?: string | null
          funil_id: string
          id?: string
          motivo_perda?: string | null
          motivo_perda_id?: string | null
          observacao_perda?: string | null
          observacoes?: string | null
          ordem?: number
          origem?: string | null
          parcelamento_implantacao?: number
          pedido_id?: string | null
          responsavel_id?: string | null
          segmento_ids?: string[] | null
          status?: string
          titulo: string
          updated_at?: string
          valor?: number
        }
        Update: {
          campanha_id?: string | null
          campos_personalizados?: NonNullable<Json>
          canal_id?: string | null
          classificacao?: number
          cliente_id?: string | null
          concorrente?: string | null
          contato_id?: string | null
          conversa_id?: string | null
          created_at?: string
          criado_via?: string
          data_fechamento?: string | null
          data_perda?: string | null
          data_previsao_fechamento?: string | null
          desconto_implantacao?: number
          desconto_implantacao_tipo?: string
          desconto_mensalidade?: number
          desconto_mensalidade_tipo?: string
          etapa_id?: string
          etapa_perda_id?: string | null
          funil_id?: string
          id?: string
          motivo_perda?: string | null
          motivo_perda_id?: string | null
          observacao_perda?: string | null
          observacoes?: string | null
          ordem?: number
          origem?: string | null
          parcelamento_implantacao?: number
          pedido_id?: string | null
          responsavel_id?: string | null
          segmento_ids?: string[] | null
          status?: string
          titulo?: string
          updated_at?: string
          valor?: number
        }
        Relationships: [
          {
            foreignKeyName: "crm_oportunidades_campanha_id_fkey"
            columns: ["campanha_id"]
            isOneToOne: false
            referencedRelation: "crm_campanhas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "crm_oportunidades_canal_id_fkey"
            columns: ["canal_id"]
            isOneToOne: false
            referencedRelation: "crm_canais"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "crm_oportunidades_cliente_id_fkey"
            columns: ["cliente_id"]
            isOneToOne: false
            referencedRelation: "clientes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "crm_oportunidades_contato_id_fkey"
            columns: ["contato_id"]
            isOneToOne: false
            referencedRelation: "cliente_contatos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "crm_oportunidades_conversa_id_fkey"
            columns: ["conversa_id"]
            isOneToOne: false
            referencedRelation: "chat_conversas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "crm_oportunidades_etapa_id_fkey"
            columns: ["etapa_id"]
            isOneToOne: false
            referencedRelation: "crm_etapas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "crm_oportunidades_etapa_perda_id_fkey"
            columns: ["etapa_perda_id"]
            isOneToOne: false
            referencedRelation: "crm_etapas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "crm_oportunidades_funil_id_fkey"
            columns: ["funil_id"]
            isOneToOne: false
            referencedRelation: "crm_funis"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "crm_oportunidades_motivo_perda_id_fkey"
            columns: ["motivo_perda_id"]
            isOneToOne: false
            referencedRelation: "crm_motivos_perda"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "crm_oportunidades_pedido_id_fkey"
            columns: ["pedido_id"]
            isOneToOne: false
            referencedRelation: "pedidos"
            referencedColumns: ["id"]
          },
        ]
      }
      crm_proposta_envios: {
        Row: {
          contato_nome: string | null
          created_at: string
          erro: string | null
          id: string
          instancia_usada: string
          numero_destino: string
          oportunidade_id: string
          setor_nome: string | null
          status_envio: string
          tipo: string
          usuario_id: string
        }
        ComputedFields: never
        Insert: {
          contato_nome?: string | null
          created_at?: string
          erro?: string | null
          id?: string
          instancia_usada: string
          numero_destino: string
          oportunidade_id: string
          setor_nome?: string | null
          status_envio?: string
          tipo?: string
          usuario_id: string
        }
        Update: {
          contato_nome?: string | null
          created_at?: string
          erro?: string | null
          id?: string
          instancia_usada?: string
          numero_destino?: string
          oportunidade_id?: string
          setor_nome?: string | null
          status_envio?: string
          tipo?: string
          usuario_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "crm_proposta_envios_oportunidade_id_fkey"
            columns: ["oportunidade_id"]
            isOneToOne: false
            referencedRelation: "crm_oportunidades"
            referencedColumns: ["id"]
          },
        ]
      }
      crm_tarefas: {
        Row: {
          canal: string
          concluido_em: string | null
          concluido_por: string | null
          created_at: string
          criado_por: string
          data_reuniao: string | null
          descricao: string
          id: string
          oportunidade_id: string
          tipo_atendimento: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          canal?: string
          concluido_em?: string | null
          concluido_por?: string | null
          created_at?: string
          criado_por: string
          data_reuniao?: string | null
          descricao?: string
          id?: string
          oportunidade_id: string
          tipo_atendimento?: string
          updated_at?: string
        }
        Update: {
          canal?: string
          concluido_em?: string | null
          concluido_por?: string | null
          created_at?: string
          criado_por?: string
          data_reuniao?: string | null
          descricao?: string
          id?: string
          oportunidade_id?: string
          tipo_atendimento?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "crm_tarefas_oportunidade_id_fkey"
            columns: ["oportunidade_id"]
            isOneToOne: false
            referencedRelation: "crm_oportunidades"
            referencedColumns: ["id"]
          },
        ]
      }
      crm_tarefas_historico: {
        Row: {
          created_at: string
          data_anterior: string | null
          data_nova: string | null
          id: string
          resposta: string
          tarefa_id: string
          tipo: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          data_anterior?: string | null
          data_nova?: string | null
          id?: string
          resposta: string
          tarefa_id: string
          tipo?: string
          user_id: string
        }
        Update: {
          created_at?: string
          data_anterior?: string | null
          data_nova?: string | null
          id?: string
          resposta?: string
          tarefa_id?: string
          tipo?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "crm_tarefas_historico_tarefa_id_fkey"
            columns: ["tarefa_id"]
            isOneToOne: false
            referencedRelation: "crm_tarefas"
            referencedColumns: ["id"]
          },
        ]
      }
      custos: {
        Row: {
          created_at: string
          despesas_adicionais: number
          despesas_adicionais_descricao: string | null
          id: string
          imposto_base: string
          imposto_tipo: string
          imposto_valor: number
          modulo_id: string | null
          plano_id: string | null
          preco_fornecedor: number
          taxa_boleto: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          despesas_adicionais?: number
          despesas_adicionais_descricao?: string | null
          id?: string
          imposto_base?: string
          imposto_tipo?: string
          imposto_valor?: number
          modulo_id?: string | null
          plano_id?: string | null
          preco_fornecedor?: number
          taxa_boleto?: number
          updated_at?: string
        }
        Update: {
          created_at?: string
          despesas_adicionais?: number
          despesas_adicionais_descricao?: string | null
          id?: string
          imposto_base?: string
          imposto_tipo?: string
          imposto_valor?: number
          modulo_id?: string | null
          plano_id?: string | null
          preco_fornecedor?: number
          taxa_boleto?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "custos_modulo_id_fkey"
            columns: ["modulo_id"]
            isOneToOne: false
            referencedRelation: "modulos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "custos_plano_id_fkey"
            columns: ["plano_id"]
            isOneToOne: false
            referencedRelation: "planos"
            referencedColumns: ["id"]
          },
        ]
      }
      document_templates: {
        Row: {
          ativo: boolean
          conteudo_html: string
          created_at: string
          filial_id: string | null
          id: string
          logo_url: string | null
          message_template_id: string | null
          nome: string
          tipo: string
          updated_at: string
          usa_clausulas: boolean
          versao: number
        }
        ComputedFields: never
        Insert: {
          ativo?: boolean
          conteudo_html?: string
          created_at?: string
          filial_id?: string | null
          id?: string
          logo_url?: string | null
          message_template_id?: string | null
          nome: string
          tipo: string
          updated_at?: string
          usa_clausulas?: boolean
          versao?: number
        }
        Update: {
          ativo?: boolean
          conteudo_html?: string
          created_at?: string
          filial_id?: string | null
          id?: string
          logo_url?: string | null
          message_template_id?: string | null
          nome?: string
          tipo?: string
          updated_at?: string
          usa_clausulas?: boolean
          versao?: number
        }
        Relationships: [
          {
            foreignKeyName: "document_templates_filial_id_fkey"
            columns: ["filial_id"]
            isOneToOne: false
            referencedRelation: "filiais"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "document_templates_message_template_id_fkey"
            columns: ["message_template_id"]
            isOneToOne: false
            referencedRelation: "message_templates"
            referencedColumns: ["id"]
          },
        ]
      }
      faturamento_cron_logs: {
        Row: {
          ano: number
          detalhes: Json | null
          executado_em: string
          id: string
          mes: number
          total_contratos: number
          total_erros: number
          total_faturados: number
          total_ja_faturados: number
        }
        ComputedFields: never
        Insert: {
          ano: number
          detalhes?: Json | null
          executado_em?: string
          id?: string
          mes: number
          total_contratos?: number
          total_erros?: number
          total_faturados?: number
          total_ja_faturados?: number
        }
        Update: {
          ano?: number
          detalhes?: Json | null
          executado_em?: string
          id?: string
          mes?: number
          total_contratos?: number
          total_erros?: number
          total_faturados?: number
          total_ja_faturados?: number
        }
        Relationships: []
      }
      faturamento_logs: {
        Row: {
          ano: number
          contrato_financeiro_id: string | null
          created_at: string
          erro: string | null
          fatura_id: string | null
          id: string
          mes: number
          status: string
          valor: number
        }
        ComputedFields: never
        Insert: {
          ano: number
          contrato_financeiro_id?: string | null
          created_at?: string
          erro?: string | null
          fatura_id?: string | null
          id?: string
          mes: number
          status?: string
          valor?: number
        }
        Update: {
          ano?: number
          contrato_financeiro_id?: string | null
          created_at?: string
          erro?: string | null
          fatura_id?: string | null
          id?: string
          mes?: number
          status?: string
          valor?: number
        }
        Relationships: [
          {
            foreignKeyName: "faturamento_logs_contrato_financeiro_id_fkey"
            columns: ["contrato_financeiro_id"]
            isOneToOne: false
            referencedRelation: "contratos_financeiros"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "faturamento_logs_fatura_id_fkey"
            columns: ["fatura_id"]
            isOneToOne: false
            referencedRelation: "faturas"
            referencedColumns: ["id"]
          },
        ]
      }
      faturamento_sync_log: {
        Row: {
          asaas_payment_id: string
          fatura_id: string | null
          id: string
          sincronizado_em: string
          status_anterior: string
          status_novo: string
        }
        ComputedFields: never
        Insert: {
          asaas_payment_id: string
          fatura_id?: string | null
          id?: string
          sincronizado_em?: string
          status_anterior: string
          status_novo: string
        }
        Update: {
          asaas_payment_id?: string
          fatura_id?: string | null
          id?: string
          sincronizado_em?: string
          status_anterior?: string
          status_novo?: string
        }
        Relationships: [
          {
            foreignKeyName: "faturamento_sync_log_fatura_id_fkey"
            columns: ["fatura_id"]
            isOneToOne: false
            referencedRelation: "faturas"
            referencedColumns: ["id"]
          },
        ]
      }
      faturas: {
        Row: {
          asaas_bank_slip_url: string | null
          asaas_barcode: string | null
          asaas_payment_id: string | null
          asaas_pix_image: string | null
          asaas_pix_qrcode: string | null
          asaas_url: string | null
          boleto_codigo_barras: string | null
          boleto_linha_digitavel: string | null
          boleto_nosso_numero: string | null
          boleto_pdf_url: string | null
          boleto_pix_qrcode: string | null
          boleto_pix_txid: string | null
          cliente_id: string
          contrato_financeiro_id: string | null
          contrato_id: string | null
          created_at: string
          data_emissao: string
          data_pagamento: string | null
          data_vencimento: string
          filial_id: string | null
          forma_pagamento: string | null
          gateway: string | null
          gateway_payment_id: string | null
          gerado_automaticamente: boolean
          id: string
          numero_fatura: string
          observacoes: string | null
          pedido_id: string | null
          referencia_ano: number | null
          referencia_mes: number | null
          status: string
          tipo: string
          updated_at: string
          valor: number
          valor_desconto: number
          valor_final: number
        }
        ComputedFields: never
        Insert: {
          asaas_bank_slip_url?: string | null
          asaas_barcode?: string | null
          asaas_payment_id?: string | null
          asaas_pix_image?: string | null
          asaas_pix_qrcode?: string | null
          asaas_url?: string | null
          boleto_codigo_barras?: string | null
          boleto_linha_digitavel?: string | null
          boleto_nosso_numero?: string | null
          boleto_pdf_url?: string | null
          boleto_pix_qrcode?: string | null
          boleto_pix_txid?: string | null
          cliente_id: string
          contrato_financeiro_id?: string | null
          contrato_id?: string | null
          created_at?: string
          data_emissao?: string
          data_pagamento?: string | null
          data_vencimento: string
          filial_id?: string | null
          forma_pagamento?: string | null
          gateway?: string | null
          gateway_payment_id?: string | null
          gerado_automaticamente?: boolean
          id?: string
          numero_fatura?: string
          observacoes?: string | null
          pedido_id?: string | null
          referencia_ano?: number | null
          referencia_mes?: number | null
          status?: string
          tipo?: string
          updated_at?: string
          valor?: number
          valor_desconto?: number
          valor_final?: number
        }
        Update: {
          asaas_bank_slip_url?: string | null
          asaas_barcode?: string | null
          asaas_payment_id?: string | null
          asaas_pix_image?: string | null
          asaas_pix_qrcode?: string | null
          asaas_url?: string | null
          boleto_codigo_barras?: string | null
          boleto_linha_digitavel?: string | null
          boleto_nosso_numero?: string | null
          boleto_pdf_url?: string | null
          boleto_pix_qrcode?: string | null
          boleto_pix_txid?: string | null
          cliente_id?: string
          contrato_financeiro_id?: string | null
          contrato_id?: string | null
          created_at?: string
          data_emissao?: string
          data_pagamento?: string | null
          data_vencimento?: string
          filial_id?: string | null
          forma_pagamento?: string | null
          gateway?: string | null
          gateway_payment_id?: string | null
          gerado_automaticamente?: boolean
          id?: string
          numero_fatura?: string
          observacoes?: string | null
          pedido_id?: string | null
          referencia_ano?: number | null
          referencia_mes?: number | null
          status?: string
          tipo?: string
          updated_at?: string
          valor?: number
          valor_desconto?: number
          valor_final?: number
        }
        Relationships: [
          {
            foreignKeyName: "faturas_cliente_id_fkey"
            columns: ["cliente_id"]
            isOneToOne: false
            referencedRelation: "clientes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "faturas_contrato_financeiro_id_fkey"
            columns: ["contrato_financeiro_id"]
            isOneToOne: false
            referencedRelation: "contratos_financeiros"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "faturas_contrato_id_fkey"
            columns: ["contrato_id"]
            isOneToOne: false
            referencedRelation: "contratos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "faturas_filial_id_fkey"
            columns: ["filial_id"]
            isOneToOne: false
            referencedRelation: "filiais"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "faturas_pedido_id_fkey"
            columns: ["pedido_id"]
            isOneToOne: false
            referencedRelation: "pedidos"
            referencedColumns: ["id"]
          },
        ]
      }
      filiais: {
        Row: {
          assinatura_url: string | null
          ativa: boolean
          bairro: string | null
          cep: string | null
          cidade: string | null
          cnpj: string | null
          complemento: string | null
          conta_financeira_padrao_id: string | null
          created_at: string
          email: string | null
          etapa_inicial_id: string | null
          id: string
          inscricao_estadual: string | null
          logo_url: string | null
          logradouro: string | null
          nome: string
          numero: string | null
          razao_social: string | null
          responsavel: string | null
          telefone: string | null
          uf: string | null
        }
        ComputedFields: never
        Insert: {
          assinatura_url?: string | null
          ativa?: boolean
          bairro?: string | null
          cep?: string | null
          cidade?: string | null
          cnpj?: string | null
          complemento?: string | null
          conta_financeira_padrao_id?: string | null
          created_at?: string
          email?: string | null
          etapa_inicial_id?: string | null
          id?: string
          inscricao_estadual?: string | null
          logo_url?: string | null
          logradouro?: string | null
          nome: string
          numero?: string | null
          razao_social?: string | null
          responsavel?: string | null
          telefone?: string | null
          uf?: string | null
        }
        Update: {
          assinatura_url?: string | null
          ativa?: boolean
          bairro?: string | null
          cep?: string | null
          cidade?: string | null
          cnpj?: string | null
          complemento?: string | null
          conta_financeira_padrao_id?: string | null
          created_at?: string
          email?: string | null
          etapa_inicial_id?: string | null
          id?: string
          inscricao_estadual?: string | null
          logo_url?: string | null
          logradouro?: string | null
          nome?: string
          numero?: string | null
          razao_social?: string | null
          responsavel?: string | null
          telefone?: string | null
          uf?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "filiais_conta_financeira_padrao_id_fkey"
            columns: ["conta_financeira_padrao_id"]
            isOneToOne: false
            referencedRelation: "fin_contas_financeiras"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "filiais_etapa_inicial_id_fkey"
            columns: ["etapa_inicial_id"]
            isOneToOne: false
            referencedRelation: "painel_etapas"
            referencedColumns: ["id"]
          },
        ]
      }
      filial_parametros: {
        Row: {
          congelar_acao: string
          congelar_etapa_id: string | null
          created_at: string
          filial_id: string
          id: string
          margem_venda_ideal: number
          parcelas_maximas_cartao: number
          pix_desconto_percentual: number
          regras_padrao_implantacao: string | null
          regras_padrao_mensalidade: string | null
          taxa_boleto_ativo: boolean
          taxa_boleto_percentual: number
          taxa_boleto_plano_conta_id: string | null
          taxa_boleto_tipo: string
          taxa_boleto_valor: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          congelar_acao?: string
          congelar_etapa_id?: string | null
          created_at?: string
          filial_id: string
          id?: string
          margem_venda_ideal?: number
          parcelas_maximas_cartao?: number
          pix_desconto_percentual?: number
          regras_padrao_implantacao?: string | null
          regras_padrao_mensalidade?: string | null
          taxa_boleto_ativo?: boolean
          taxa_boleto_percentual?: number
          taxa_boleto_plano_conta_id?: string | null
          taxa_boleto_tipo?: string
          taxa_boleto_valor?: number
          updated_at?: string
        }
        Update: {
          congelar_acao?: string
          congelar_etapa_id?: string | null
          created_at?: string
          filial_id?: string
          id?: string
          margem_venda_ideal?: number
          parcelas_maximas_cartao?: number
          pix_desconto_percentual?: number
          regras_padrao_implantacao?: string | null
          regras_padrao_mensalidade?: string | null
          taxa_boleto_ativo?: boolean
          taxa_boleto_percentual?: number
          taxa_boleto_plano_conta_id?: string | null
          taxa_boleto_tipo?: string
          taxa_boleto_valor?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "filial_parametros_congelar_etapa_id_fkey"
            columns: ["congelar_etapa_id"]
            isOneToOne: false
            referencedRelation: "painel_etapas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "filial_parametros_filial_id_fkey"
            columns: ["filial_id"]
            isOneToOne: true
            referencedRelation: "filiais"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "filial_parametros_taxa_boleto_plano_conta_id_fkey"
            columns: ["taxa_boleto_plano_conta_id"]
            isOneToOne: false
            referencedRelation: "fin_plano_contas"
            referencedColumns: ["id"]
          },
        ]
      }
      fin_centros_custo: {
        Row: {
          ativo: boolean
          codigo: string | null
          created_at: string
          descricao: string | null
          filial_id: string | null
          id: string
          nome: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          ativo?: boolean
          codigo?: string | null
          created_at?: string
          descricao?: string | null
          filial_id?: string | null
          id?: string
          nome: string
          updated_at?: string
        }
        Update: {
          ativo?: boolean
          codigo?: string | null
          created_at?: string
          descricao?: string | null
          filial_id?: string | null
          id?: string
          nome?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "fin_centros_custo_filial_id_fkey"
            columns: ["filial_id"]
            isOneToOne: false
            referencedRelation: "filiais"
            referencedColumns: ["id"]
          },
        ]
      }
      fin_contas_financeiras: {
        Row: {
          agencia: string | null
          ativo: boolean
          banco: string | null
          created_at: string
          filial_id: string | null
          id: string
          nome: string
          numero_conta: string | null
          saldo_inicial: number
          tipo: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          agencia?: string | null
          ativo?: boolean
          banco?: string | null
          created_at?: string
          filial_id?: string | null
          id?: string
          nome: string
          numero_conta?: string | null
          saldo_inicial?: number
          tipo?: string
          updated_at?: string
        }
        Update: {
          agencia?: string | null
          ativo?: boolean
          banco?: string | null
          created_at?: string
          filial_id?: string | null
          id?: string
          nome?: string
          numero_conta?: string | null
          saldo_inicial?: number
          tipo?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "fin_contas_financeiras_filial_id_fkey"
            columns: ["filial_id"]
            isOneToOne: false
            referencedRelation: "filiais"
            referencedColumns: ["id"]
          },
        ]
      }
      fin_despesa_rateios: {
        Row: {
          centro_custo_id: string
          created_at: string
          despesa_id: string
          id: string
          percentual: number
        }
        ComputedFields: never
        Insert: {
          centro_custo_id: string
          created_at?: string
          despesa_id: string
          id?: string
          percentual?: number
        }
        Update: {
          centro_custo_id?: string
          created_at?: string
          despesa_id?: string
          id?: string
          percentual?: number
        }
        Relationships: [
          {
            foreignKeyName: "fin_despesa_rateios_centro_custo_id_fkey"
            columns: ["centro_custo_id"]
            isOneToOne: false
            referencedRelation: "fin_centros_custo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fin_despesa_rateios_despesa_id_fkey"
            columns: ["despesa_id"]
            isOneToOne: false
            referencedRelation: "fin_despesas"
            referencedColumns: ["id"]
          },
        ]
      }
      fin_despesas: {
        Row: {
          anexo_url: string | null
          codigo_barras: string | null
          conta_financeira_id: string
          created_at: string
          created_by: string | null
          data_emissao: string
          data_pagamento: string | null
          data_vencimento: string
          descricao: string | null
          filial_id: string | null
          forma_pagamento_id: string
          fornecedor_id: string
          grupo_id: string
          id: string
          juros_percentual: number
          juros_valor: number
          parcela_numero: number
          parcela_total: number
          plano_conta_id: string
          plano_conta_juros_id: string | null
          recorrencia_periodo: string | null
          recorrencia_vezes: number | null
          recorrente: boolean
          status: string
          updated_at: string
          valor: number
          valor_pago: number | null
        }
        ComputedFields: never
        Insert: {
          anexo_url?: string | null
          codigo_barras?: string | null
          conta_financeira_id: string
          created_at?: string
          created_by?: string | null
          data_emissao?: string
          data_pagamento?: string | null
          data_vencimento: string
          descricao?: string | null
          filial_id?: string | null
          forma_pagamento_id: string
          fornecedor_id: string
          grupo_id?: string
          id?: string
          juros_percentual?: number
          juros_valor?: number
          parcela_numero?: number
          parcela_total?: number
          plano_conta_id: string
          plano_conta_juros_id?: string | null
          recorrencia_periodo?: string | null
          recorrencia_vezes?: number | null
          recorrente?: boolean
          status?: string
          updated_at?: string
          valor?: number
          valor_pago?: number | null
        }
        Update: {
          anexo_url?: string | null
          codigo_barras?: string | null
          conta_financeira_id?: string
          created_at?: string
          created_by?: string | null
          data_emissao?: string
          data_pagamento?: string | null
          data_vencimento?: string
          descricao?: string | null
          filial_id?: string | null
          forma_pagamento_id?: string
          fornecedor_id?: string
          grupo_id?: string
          id?: string
          juros_percentual?: number
          juros_valor?: number
          parcela_numero?: number
          parcela_total?: number
          plano_conta_id?: string
          plano_conta_juros_id?: string | null
          recorrencia_periodo?: string | null
          recorrencia_vezes?: number | null
          recorrente?: boolean
          status?: string
          updated_at?: string
          valor?: number
          valor_pago?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "fin_despesas_conta_financeira_id_fkey"
            columns: ["conta_financeira_id"]
            isOneToOne: false
            referencedRelation: "fin_contas_financeiras"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fin_despesas_filial_id_fkey"
            columns: ["filial_id"]
            isOneToOne: false
            referencedRelation: "filiais"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fin_despesas_forma_pagamento_id_fkey"
            columns: ["forma_pagamento_id"]
            isOneToOne: false
            referencedRelation: "fin_formas_pagamento"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fin_despesas_fornecedor_id_fkey"
            columns: ["fornecedor_id"]
            isOneToOne: false
            referencedRelation: "fornecedores"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fin_despesas_plano_conta_id_fkey"
            columns: ["plano_conta_id"]
            isOneToOne: false
            referencedRelation: "fin_plano_contas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fin_despesas_plano_conta_juros_id_fkey"
            columns: ["plano_conta_juros_id"]
            isOneToOne: false
            referencedRelation: "fin_plano_contas"
            referencedColumns: ["id"]
          },
        ]
      }
      fin_formas_pagamento: {
        Row: {
          ativo: boolean
          created_at: string
          exige_conta: boolean
          id: string
          nome: string
          ordem: number
          tipo: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          ativo?: boolean
          created_at?: string
          exige_conta?: boolean
          id?: string
          nome: string
          ordem?: number
          tipo?: string
          updated_at?: string
        }
        Update: {
          ativo?: boolean
          created_at?: string
          exige_conta?: boolean
          id?: string
          nome?: string
          ordem?: number
          tipo?: string
          updated_at?: string
        }
        Relationships: []
      }
      fin_movimentacoes: {
        Row: {
          anexo_url: string | null
          categoria: string | null
          conta_destino_id: string | null
          conta_financeira_id: string
          created_at: string
          created_by: string | null
          data_movimentacao: string
          descricao: string | null
          filial_id: string | null
          fornecedor_id: string | null
          id: string
          observacao: string | null
          origem: string | null
          origem_id: string | null
          plano_conta_id: string | null
          tipo: string
          updated_at: string
          valor: number
        }
        ComputedFields: never
        Insert: {
          anexo_url?: string | null
          categoria?: string | null
          conta_destino_id?: string | null
          conta_financeira_id: string
          created_at?: string
          created_by?: string | null
          data_movimentacao?: string
          descricao?: string | null
          filial_id?: string | null
          fornecedor_id?: string | null
          id?: string
          observacao?: string | null
          origem?: string | null
          origem_id?: string | null
          plano_conta_id?: string | null
          tipo: string
          updated_at?: string
          valor: number
        }
        Update: {
          anexo_url?: string | null
          categoria?: string | null
          conta_destino_id?: string | null
          conta_financeira_id?: string
          created_at?: string
          created_by?: string | null
          data_movimentacao?: string
          descricao?: string | null
          filial_id?: string | null
          fornecedor_id?: string | null
          id?: string
          observacao?: string | null
          origem?: string | null
          origem_id?: string | null
          plano_conta_id?: string | null
          tipo?: string
          updated_at?: string
          valor?: number
        }
        Relationships: [
          {
            foreignKeyName: "fin_movimentacoes_conta_destino_id_fkey"
            columns: ["conta_destino_id"]
            isOneToOne: false
            referencedRelation: "fin_contas_financeiras"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fin_movimentacoes_conta_financeira_id_fkey"
            columns: ["conta_financeira_id"]
            isOneToOne: false
            referencedRelation: "fin_contas_financeiras"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fin_movimentacoes_filial_id_fkey"
            columns: ["filial_id"]
            isOneToOne: false
            referencedRelation: "filiais"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fin_movimentacoes_fornecedor_id_fkey"
            columns: ["fornecedor_id"]
            isOneToOne: false
            referencedRelation: "fornecedores"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fin_movimentacoes_plano_conta_id_fkey"
            columns: ["plano_conta_id"]
            isOneToOne: false
            referencedRelation: "fin_plano_contas"
            referencedColumns: ["id"]
          },
        ]
      }
      fin_plano_contas: {
        Row: {
          aceita_lancamento: boolean
          ativo: boolean
          codigo: string
          created_at: string
          id: string
          nao_valoriza_dre: boolean
          nivel: number
          nome: string
          ordem: number
          parent_id: string | null
          tipo: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          aceita_lancamento?: boolean
          ativo?: boolean
          codigo: string
          created_at?: string
          id?: string
          nao_valoriza_dre?: boolean
          nivel?: number
          nome: string
          ordem?: number
          parent_id?: string | null
          tipo?: string
          updated_at?: string
        }
        Update: {
          aceita_lancamento?: boolean
          ativo?: boolean
          codigo?: string
          created_at?: string
          id?: string
          nao_valoriza_dre?: boolean
          nivel?: number
          nome?: string
          ordem?: number
          parent_id?: string | null
          tipo?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "fin_plano_contas_parent_id_fkey"
            columns: ["parent_id"]
            isOneToOne: false
            referencedRelation: "fin_plano_contas"
            referencedColumns: ["id"]
          },
        ]
      }
      fornecedores: {
        Row: {
          ativo: boolean
          bairro: string | null
          cep: string | null
          cidade: string | null
          cnpj_cpf: string
          complemento: string | null
          contato_nome: string | null
          created_at: string
          email: string | null
          id: string
          inscricao_estadual: string | null
          logradouro: string | null
          nome_fantasia: string
          numero: string | null
          observacoes: string | null
          plano_conta_id: string | null
          razao_social: string | null
          telefone: string | null
          uf: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          ativo?: boolean
          bairro?: string | null
          cep?: string | null
          cidade?: string | null
          cnpj_cpf: string
          complemento?: string | null
          contato_nome?: string | null
          created_at?: string
          email?: string | null
          id?: string
          inscricao_estadual?: string | null
          logradouro?: string | null
          nome_fantasia: string
          numero?: string | null
          observacoes?: string | null
          plano_conta_id?: string | null
          razao_social?: string | null
          telefone?: string | null
          uf?: string | null
          updated_at?: string
        }
        Update: {
          ativo?: boolean
          bairro?: string | null
          cep?: string | null
          cidade?: string | null
          cnpj_cpf?: string
          complemento?: string | null
          contato_nome?: string | null
          created_at?: string
          email?: string | null
          id?: string
          inscricao_estadual?: string | null
          logradouro?: string | null
          nome_fantasia?: string
          numero?: string | null
          observacoes?: string | null
          plano_conta_id?: string | null
          razao_social?: string | null
          telefone?: string | null
          uf?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "fornecedores_plano_conta_id_fkey"
            columns: ["plano_conta_id"]
            isOneToOne: false
            referencedRelation: "fin_plano_contas"
            referencedColumns: ["id"]
          },
        ]
      }
      helpdesk_modelos_ticket: {
        Row: {
          ativo: boolean
          corpo_html: string
          created_at: string
          id: string
          nome: string
          tipo_atendimento_id: string | null
          titulo_padrao: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          ativo?: boolean
          corpo_html?: string
          created_at?: string
          id?: string
          nome: string
          tipo_atendimento_id?: string | null
          titulo_padrao?: string | null
          updated_at?: string
        }
        Update: {
          ativo?: boolean
          corpo_html?: string
          created_at?: string
          id?: string
          nome?: string
          tipo_atendimento_id?: string | null
          titulo_padrao?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "helpdesk_modelos_ticket_tipo_atendimento_id_fkey"
            columns: ["tipo_atendimento_id"]
            isOneToOne: false
            referencedRelation: "helpdesk_tipos_atendimento"
            referencedColumns: ["id"]
          },
        ]
      }
      helpdesk_tags: {
        Row: {
          ativo: boolean
          created_at: string
          id: string
          nome: string
        }
        ComputedFields: never
        Insert: {
          ativo?: boolean
          created_at?: string
          id?: string
          nome: string
        }
        Update: {
          ativo?: boolean
          created_at?: string
          id?: string
          nome?: string
        }
        Relationships: []
      }
      helpdesk_tipos_atendimento: {
        Row: {
          ativo: boolean
          created_at: string
          descricao: string | null
          id: string
          mesa_padrao: string
          nome: string
          sla_horas: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          ativo?: boolean
          created_at?: string
          descricao?: string | null
          id?: string
          mesa_padrao?: string
          nome: string
          sla_horas?: number
          updated_at?: string
        }
        Update: {
          ativo?: boolean
          created_at?: string
          descricao?: string | null
          id?: string
          mesa_padrao?: string
          nome?: string
          sla_horas?: number
          updated_at?: string
        }
        Relationships: []
      }
      integracoes_config: {
        Row: {
          ativo: boolean
          config: NonNullable<Json>
          created_at: string
          id: string
          nome: string
          server_url: string | null
          token: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          ativo?: boolean
          config?: NonNullable<Json>
          created_at?: string
          id?: string
          nome: string
          server_url?: string | null
          token?: string | null
          updated_at?: string
        }
        Update: {
          ativo?: boolean
          config?: NonNullable<Json>
          created_at?: string
          id?: string
          nome?: string
          server_url?: string | null
          token?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      jornada_atividades: {
        Row: {
          checklist: NonNullable<Json>
          created_at: string
          descricao: string | null
          etapa_id: string
          horas_estimadas: number
          id: string
          mesa_atendimento_id: string | null
          nome: string
          ordem: number
          tipo_responsabilidade: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          checklist?: NonNullable<Json>
          created_at?: string
          descricao?: string | null
          etapa_id: string
          horas_estimadas?: number
          id?: string
          mesa_atendimento_id?: string | null
          nome: string
          ordem?: number
          tipo_responsabilidade?: string
          updated_at?: string
        }
        Update: {
          checklist?: NonNullable<Json>
          created_at?: string
          descricao?: string | null
          etapa_id?: string
          horas_estimadas?: number
          id?: string
          mesa_atendimento_id?: string | null
          nome?: string
          ordem?: number
          tipo_responsabilidade?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "jornada_atividades_etapa_id_fkey"
            columns: ["etapa_id"]
            isOneToOne: false
            referencedRelation: "jornada_etapas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "jornada_atividades_mesa_atendimento_id_fkey"
            columns: ["mesa_atendimento_id"]
            isOneToOne: false
            referencedRelation: "mesas_atendimento"
            referencedColumns: ["id"]
          },
        ]
      }
      jornada_etapas: {
        Row: {
          created_at: string
          descricao: string | null
          id: string
          jornada_id: string
          mesa_atendimento_id: string | null
          nome: string
          ordem: number
          permite_clonar: boolean
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          descricao?: string | null
          id?: string
          jornada_id: string
          mesa_atendimento_id?: string | null
          nome: string
          ordem?: number
          permite_clonar?: boolean
          updated_at?: string
        }
        Update: {
          created_at?: string
          descricao?: string | null
          id?: string
          jornada_id?: string
          mesa_atendimento_id?: string | null
          nome?: string
          ordem?: number
          permite_clonar?: boolean
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "jornada_etapas_jornada_id_fkey"
            columns: ["jornada_id"]
            isOneToOne: false
            referencedRelation: "jornadas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "jornada_etapas_mesa_atendimento_id_fkey"
            columns: ["mesa_atendimento_id"]
            isOneToOne: false
            referencedRelation: "mesas_atendimento"
            referencedColumns: ["id"]
          },
        ]
      }
      jornadas: {
        Row: {
          ativo: boolean
          created_at: string
          descricao: string | null
          filial_id: string | null
          id: string
          nome: string
          updated_at: string
          vinculo_id: string
          vinculo_tipo: string
        }
        ComputedFields: never
        Insert: {
          ativo?: boolean
          created_at?: string
          descricao?: string | null
          filial_id?: string | null
          id?: string
          nome: string
          updated_at?: string
          vinculo_id: string
          vinculo_tipo: string
        }
        Update: {
          ativo?: boolean
          created_at?: string
          descricao?: string | null
          filial_id?: string | null
          id?: string
          nome?: string
          updated_at?: string
          vinculo_id?: string
          vinculo_tipo?: string
        }
        Relationships: [
          {
            foreignKeyName: "jornadas_filial_id_fkey"
            columns: ["filial_id"]
            isOneToOne: false
            referencedRelation: "filiais"
            referencedColumns: ["id"]
          },
        ]
      }
      login_attempts: {
        Row: {
          created_at: string
          email: string
          id: string
          ip_address: string | null
          success: boolean
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          id?: string
          ip_address?: string | null
          success?: boolean
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          ip_address?: string | null
          success?: boolean
        }
        Relationships: []
      }
      mesas_atendimento: {
        Row: {
          ativo: boolean
          cor: string | null
          created_at: string
          descricao: string | null
          id: string
          nome: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          ativo?: boolean
          cor?: string | null
          created_at?: string
          descricao?: string | null
          id?: string
          nome: string
          updated_at?: string
        }
        Update: {
          ativo?: boolean
          cor?: string | null
          created_at?: string
          descricao?: string | null
          id?: string
          nome?: string
          updated_at?: string
        }
        Relationships: []
      }
      message_templates: {
        Row: {
          ativo: boolean
          categoria: string
          conteudo: string
          created_at: string
          descricao: string | null
          id: string
          meta_buttons: NonNullable<Json>
          meta_language: string | null
          meta_template_name: string | null
          meta_template_status: string | null
          meta_template_type: string | null
          meta_variaveis: NonNullable<Json>
          nome: string
          setor_id: string | null
          tipo: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          ativo?: boolean
          categoria?: string
          conteudo?: string
          created_at?: string
          descricao?: string | null
          id?: string
          meta_buttons?: NonNullable<Json>
          meta_language?: string | null
          meta_template_name?: string | null
          meta_template_status?: string | null
          meta_template_type?: string | null
          meta_variaveis?: NonNullable<Json>
          nome: string
          setor_id?: string | null
          tipo?: string
          updated_at?: string
        }
        Update: {
          ativo?: boolean
          categoria?: string
          conteudo?: string
          created_at?: string
          descricao?: string | null
          id?: string
          meta_buttons?: NonNullable<Json>
          meta_language?: string | null
          meta_template_name?: string | null
          meta_template_status?: string | null
          meta_template_type?: string | null
          meta_variaveis?: NonNullable<Json>
          nome?: string
          setor_id?: string | null
          tipo?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "message_templates_setor_id_fkey"
            columns: ["setor_id"]
            isOneToOne: false
            referencedRelation: "setores"
            referencedColumns: ["id"]
          },
        ]
      }
      modelos_contrato: {
        Row: {
          arquivo_docx_url: string | null
          ativo: boolean
          created_at: string
          filial_id: string | null
          id: string
          nome: string
          tipo: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          arquivo_docx_url?: string | null
          ativo?: boolean
          created_at?: string
          filial_id?: string | null
          id?: string
          nome: string
          tipo?: string
          updated_at?: string
        }
        Update: {
          arquivo_docx_url?: string | null
          ativo?: boolean
          created_at?: string
          filial_id?: string | null
          id?: string
          nome?: string
          tipo?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "modelos_contrato_filial_id_fkey"
            columns: ["filial_id"]
            isOneToOne: false
            referencedRelation: "filiais"
            referencedColumns: ["id"]
          },
        ]
      }
      modulos: {
        Row: {
          ativo: boolean
          created_at: string
          descricao: string | null
          fornecedor_id: string | null
          id: string
          nome: string
          permite_revenda: boolean
          quantidade_maxima: number | null
          valor_implantacao_modulo: number | null
          valor_mensalidade_modulo: number | null
        }
        ComputedFields: never
        Insert: {
          ativo?: boolean
          created_at?: string
          descricao?: string | null
          fornecedor_id?: string | null
          id?: string
          nome: string
          permite_revenda?: boolean
          quantidade_maxima?: number | null
          valor_implantacao_modulo?: number | null
          valor_mensalidade_modulo?: number | null
        }
        Update: {
          ativo?: boolean
          created_at?: string
          descricao?: string | null
          fornecedor_id?: string | null
          id?: string
          nome?: string
          permite_revenda?: boolean
          quantidade_maxima?: number | null
          valor_implantacao_modulo?: number | null
          valor_mensalidade_modulo?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "modulos_fornecedor_id_fkey"
            columns: ["fornecedor_id"]
            isOneToOne: false
            referencedRelation: "fornecedores"
            referencedColumns: ["id"]
          },
        ]
      }
      notas_fiscais: {
        Row: {
          cliente_id: string
          created_at: string
          data_emissao: string
          fatura_id: string | null
          filial_id: string | null
          id: string
          numero_nf: string
          observacoes: string | null
          pdf_url: string | null
          serie: string | null
          status: string
          updated_at: string
          valor: number
          xml_url: string | null
        }
        ComputedFields: never
        Insert: {
          cliente_id: string
          created_at?: string
          data_emissao?: string
          fatura_id?: string | null
          filial_id?: string | null
          id?: string
          numero_nf: string
          observacoes?: string | null
          pdf_url?: string | null
          serie?: string | null
          status?: string
          updated_at?: string
          valor?: number
          xml_url?: string | null
        }
        Update: {
          cliente_id?: string
          created_at?: string
          data_emissao?: string
          fatura_id?: string | null
          filial_id?: string | null
          id?: string
          numero_nf?: string
          observacoes?: string | null
          pdf_url?: string | null
          serie?: string | null
          status?: string
          updated_at?: string
          valor?: number
          xml_url?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "notas_fiscais_cliente_id_fkey"
            columns: ["cliente_id"]
            isOneToOne: false
            referencedRelation: "clientes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "notas_fiscais_fatura_id_fkey"
            columns: ["fatura_id"]
            isOneToOne: false
            referencedRelation: "faturas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "notas_fiscais_filial_id_fkey"
            columns: ["filial_id"]
            isOneToOne: false
            referencedRelation: "filiais"
            referencedColumns: ["id"]
          },
        ]
      }
      notificacoes: {
        Row: {
          created_at: string
          criado_por: string
          destinatario_role: string | null
          destinatario_user_id: string | null
          id: string
          mensagem: string
          metadata: Json | null
          tipo: string
          titulo: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          criado_por: string
          destinatario_role?: string | null
          destinatario_user_id?: string | null
          id?: string
          mensagem: string
          metadata?: Json | null
          tipo?: string
          titulo: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          criado_por?: string
          destinatario_role?: string | null
          destinatario_user_id?: string | null
          id?: string
          mensagem?: string
          metadata?: Json | null
          tipo?: string
          titulo?: string
          updated_at?: string
        }
        Relationships: []
      }
      notificacoes_cobranca_log: {
        Row: {
          canal: string
          cliente_id: string
          enviado_em: string
          fatura_id: string
          id: string
          status_envio: string
          tipo_gatilho: string
        }
        ComputedFields: never
        Insert: {
          canal?: string
          cliente_id: string
          enviado_em?: string
          fatura_id: string
          id?: string
          status_envio?: string
          tipo_gatilho: string
        }
        Update: {
          canal?: string
          cliente_id?: string
          enviado_em?: string
          fatura_id?: string
          id?: string
          status_envio?: string
          tipo_gatilho?: string
        }
        Relationships: [
          {
            foreignKeyName: "notificacoes_cobranca_log_fatura_id_fkey"
            columns: ["fatura_id"]
            isOneToOne: false
            referencedRelation: "faturas"
            referencedColumns: ["id"]
          },
        ]
      }
      notificacoes_lidas: {
        Row: {
          id: string
          lido_em: string
          notificacao_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          lido_em?: string
          notificacao_id: string
          user_id: string
        }
        Update: {
          id?: string
          lido_em?: string
          notificacao_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "notificacoes_lidas_notificacao_id_fkey"
            columns: ["notificacao_id"]
            isOneToOne: false
            referencedRelation: "notificacoes"
            referencedColumns: ["id"]
          },
        ]
      }
      painel_agendamentos: {
        Row: {
          atividade_id: string | null
          card_id: string | null
          checklist_index: number
          cor_evento: string | null
          created_at: string
          criado_por: string | null
          data: string
          etapa_execucao_id: string | null
          etapa_id: string | null
          filial_id: string | null
          finalizado_em: string | null
          finalizado_por: string | null
          hora_fim: string | null
          hora_inicio: string | null
          id: string
          iniciado_em: string | null
          iniciado_por: string | null
          mesa_id: string | null
          observacao: string | null
          origem: string
          status: string
          ticket_id: string | null
          titulo: string | null
        }
        ComputedFields: never
        Insert: {
          atividade_id?: string | null
          card_id?: string | null
          checklist_index: number
          cor_evento?: string | null
          created_at?: string
          criado_por?: string | null
          data: string
          etapa_execucao_id?: string | null
          etapa_id?: string | null
          filial_id?: string | null
          finalizado_em?: string | null
          finalizado_por?: string | null
          hora_fim?: string | null
          hora_inicio?: string | null
          id?: string
          iniciado_em?: string | null
          iniciado_por?: string | null
          mesa_id?: string | null
          observacao?: string | null
          origem?: string
          status?: string
          ticket_id?: string | null
          titulo?: string | null
        }
        Update: {
          atividade_id?: string | null
          card_id?: string | null
          checklist_index?: number
          cor_evento?: string | null
          created_at?: string
          criado_por?: string | null
          data?: string
          etapa_execucao_id?: string | null
          etapa_id?: string | null
          filial_id?: string | null
          finalizado_em?: string | null
          finalizado_por?: string | null
          hora_fim?: string | null
          hora_inicio?: string | null
          id?: string
          iniciado_em?: string | null
          iniciado_por?: string | null
          mesa_id?: string | null
          observacao?: string | null
          origem?: string
          status?: string
          ticket_id?: string | null
          titulo?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "painel_agendamentos_atividade_id_fkey"
            columns: ["atividade_id"]
            isOneToOne: false
            referencedRelation: "jornada_atividades"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "painel_agendamentos_card_id_fkey"
            columns: ["card_id"]
            isOneToOne: false
            referencedRelation: "painel_atendimento"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "painel_agendamentos_etapa_execucao_id_fkey"
            columns: ["etapa_execucao_id"]
            isOneToOne: false
            referencedRelation: "painel_etapas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "painel_agendamentos_etapa_id_fkey"
            columns: ["etapa_id"]
            isOneToOne: false
            referencedRelation: "painel_etapas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "painel_agendamentos_filial_id_fkey"
            columns: ["filial_id"]
            isOneToOne: false
            referencedRelation: "filiais"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "painel_agendamentos_mesa_id_fkey"
            columns: ["mesa_id"]
            isOneToOne: false
            referencedRelation: "mesas_atendimento"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "painel_agendamentos_ticket_id_fkey"
            columns: ["ticket_id"]
            isOneToOne: false
            referencedRelation: "tickets"
            referencedColumns: ["id"]
          },
        ]
      }
      painel_alertas_enviados: {
        Row: {
          alerta_id: string
          canal: string
          card_id: string
          detalhes: NonNullable<Json>
          enviado_em: string
          id: string
          nivel: number
        }
        ComputedFields: never
        Insert: {
          alerta_id: string
          canal: string
          card_id: string
          detalhes?: NonNullable<Json>
          enviado_em?: string
          id?: string
          nivel: number
        }
        Update: {
          alerta_id?: string
          canal?: string
          card_id?: string
          detalhes?: NonNullable<Json>
          enviado_em?: string
          id?: string
          nivel?: number
        }
        Relationships: [
          {
            foreignKeyName: "painel_alertas_enviados_alerta_id_fkey"
            columns: ["alerta_id"]
            isOneToOne: false
            referencedRelation: "painel_etapa_alertas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "painel_alertas_enviados_card_id_fkey"
            columns: ["card_id"]
            isOneToOne: false
            referencedRelation: "painel_atendimento"
            referencedColumns: ["id"]
          },
        ]
      }
      painel_apontamentos: {
        Row: {
          apontado_por: string
          card_id: string
          created_at: string
          id: string
          motivo: string | null
          usuario_id: string
        }
        ComputedFields: never
        Insert: {
          apontado_por: string
          card_id: string
          created_at?: string
          id?: string
          motivo?: string | null
          usuario_id: string
        }
        Update: {
          apontado_por?: string
          card_id?: string
          created_at?: string
          id?: string
          motivo?: string | null
          usuario_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "painel_apontamentos_card_id_fkey"
            columns: ["card_id"]
            isOneToOne: false
            referencedRelation: "painel_atendimento"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "painel_apontamentos_usuario_id_fkey"
            columns: ["usuario_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      painel_atendimento: {
        Row: {
          aponta_tecnico_agenda: boolean
          cliente_id: string
          comentario: string | null
          contrato_id: string
          created_at: string
          etapa_id: string
          etapa_origem_id: string | null
          filial_id: string
          id: string
          iniciado_em: string | null
          iniciado_por: string | null
          jornada_id: string | null
          observacoes: string | null
          pausado: boolean
          pausado_em: string | null
          pausado_motivo: string | null
          pausado_por: string | null
          pedido_id: string | null
          plano_id: string | null
          responsavel_id: string | null
          sla_horas: number
          status_projeto: string
          tipo_atendimento_local: string | null
          tipo_operacao: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          aponta_tecnico_agenda?: boolean
          cliente_id: string
          comentario?: string | null
          contrato_id: string
          created_at?: string
          etapa_id: string
          etapa_origem_id?: string | null
          filial_id: string
          id?: string
          iniciado_em?: string | null
          iniciado_por?: string | null
          jornada_id?: string | null
          observacoes?: string | null
          pausado?: boolean
          pausado_em?: string | null
          pausado_motivo?: string | null
          pausado_por?: string | null
          pedido_id?: string | null
          plano_id?: string | null
          responsavel_id?: string | null
          sla_horas?: number
          status_projeto?: string
          tipo_atendimento_local?: string | null
          tipo_operacao: string
          updated_at?: string
        }
        Update: {
          aponta_tecnico_agenda?: boolean
          cliente_id?: string
          comentario?: string | null
          contrato_id?: string
          created_at?: string
          etapa_id?: string
          etapa_origem_id?: string | null
          filial_id?: string
          id?: string
          iniciado_em?: string | null
          iniciado_por?: string | null
          jornada_id?: string | null
          observacoes?: string | null
          pausado?: boolean
          pausado_em?: string | null
          pausado_motivo?: string | null
          pausado_por?: string | null
          pedido_id?: string | null
          plano_id?: string | null
          responsavel_id?: string | null
          sla_horas?: number
          status_projeto?: string
          tipo_atendimento_local?: string | null
          tipo_operacao?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "painel_atendimento_cliente_id_fkey"
            columns: ["cliente_id"]
            isOneToOne: false
            referencedRelation: "clientes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "painel_atendimento_contrato_id_fkey"
            columns: ["contrato_id"]
            isOneToOne: false
            referencedRelation: "contratos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "painel_atendimento_etapa_id_fkey"
            columns: ["etapa_id"]
            isOneToOne: false
            referencedRelation: "painel_etapas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "painel_atendimento_filial_id_fkey"
            columns: ["filial_id"]
            isOneToOne: false
            referencedRelation: "filiais"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "painel_atendimento_jornada_id_fkey"
            columns: ["jornada_id"]
            isOneToOne: false
            referencedRelation: "jornadas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "painel_atendimento_pedido_id_fkey"
            columns: ["pedido_id"]
            isOneToOne: false
            referencedRelation: "pedidos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "painel_atendimento_plano_id_fkey"
            columns: ["plano_id"]
            isOneToOne: false
            referencedRelation: "planos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "painel_atendimento_responsavel_id_fkey"
            columns: ["responsavel_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      painel_atividade_execucao: {
        Row: {
          atividade_id: string | null
          card_id: string
          concluido_em: string | null
          concluido_por: string | null
          created_at: string
          etapa_id: string | null
          finalizado_em_atraso: boolean | null
          id: string
          iniciado_em: string | null
          iniciado_por: string | null
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          atividade_id?: string | null
          card_id: string
          concluido_em?: string | null
          concluido_por?: string | null
          created_at?: string
          etapa_id?: string | null
          finalizado_em_atraso?: boolean | null
          id?: string
          iniciado_em?: string | null
          iniciado_por?: string | null
          status?: string
          updated_at?: string
        }
        Update: {
          atividade_id?: string | null
          card_id?: string
          concluido_em?: string | null
          concluido_por?: string | null
          created_at?: string
          etapa_id?: string | null
          finalizado_em_atraso?: boolean | null
          id?: string
          iniciado_em?: string | null
          iniciado_por?: string | null
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "painel_atividade_execucao_atividade_id_fkey"
            columns: ["atividade_id"]
            isOneToOne: false
            referencedRelation: "jornada_atividades"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "painel_atividade_execucao_card_id_fkey"
            columns: ["card_id"]
            isOneToOne: false
            referencedRelation: "painel_atendimento"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "painel_atividade_execucao_etapa_id_fkey"
            columns: ["etapa_id"]
            isOneToOne: false
            referencedRelation: "painel_etapas"
            referencedColumns: ["id"]
          },
        ]
      }
      painel_checklist_progresso: {
        Row: {
          atividade_id: string | null
          card_id: string
          checklist_index: number
          concluido: boolean
          concluido_em: string | null
          concluido_por: string | null
          created_at: string
          id: string
          updated_at: string
          valor_data: string | null
          valor_texto: string | null
        }
        ComputedFields: never
        Insert: {
          atividade_id?: string | null
          card_id: string
          checklist_index: number
          concluido?: boolean
          concluido_em?: string | null
          concluido_por?: string | null
          created_at?: string
          id?: string
          updated_at?: string
          valor_data?: string | null
          valor_texto?: string | null
        }
        Update: {
          atividade_id?: string | null
          card_id?: string
          checklist_index?: number
          concluido?: boolean
          concluido_em?: string | null
          concluido_por?: string | null
          created_at?: string
          id?: string
          updated_at?: string
          valor_data?: string | null
          valor_texto?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "painel_checklist_progresso_atividade_id_fkey"
            columns: ["atividade_id"]
            isOneToOne: false
            referencedRelation: "jornada_atividades"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "painel_checklist_progresso_card_id_fkey"
            columns: ["card_id"]
            isOneToOne: false
            referencedRelation: "painel_atendimento"
            referencedColumns: ["id"]
          },
        ]
      }
      painel_comentarios: {
        Row: {
          anexo_nome: string | null
          anexo_url: string | null
          anexos: Json | null
          card_id: string
          created_at: string
          criado_por: string
          etapa_id: string | null
          id: string
          parent_id: string | null
          texto: string
        }
        ComputedFields: never
        Insert: {
          anexo_nome?: string | null
          anexo_url?: string | null
          anexos?: Json | null
          card_id: string
          created_at?: string
          criado_por: string
          etapa_id?: string | null
          id?: string
          parent_id?: string | null
          texto: string
        }
        Update: {
          anexo_nome?: string | null
          anexo_url?: string | null
          anexos?: Json | null
          card_id?: string
          created_at?: string
          criado_por?: string
          etapa_id?: string | null
          id?: string
          parent_id?: string | null
          texto?: string
        }
        Relationships: [
          {
            foreignKeyName: "painel_comentarios_card_id_fkey"
            columns: ["card_id"]
            isOneToOne: false
            referencedRelation: "painel_atendimento"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "painel_comentarios_etapa_id_fkey"
            columns: ["etapa_id"]
            isOneToOne: false
            referencedRelation: "painel_etapas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "painel_comentarios_parent_id_fkey"
            columns: ["parent_id"]
            isOneToOne: false
            referencedRelation: "painel_comentarios"
            referencedColumns: ["id"]
          },
        ]
      }
      painel_curtidas: {
        Row: {
          comentario_id: string
          created_at: string
          id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          comentario_id: string
          created_at?: string
          id?: string
          user_id: string
        }
        Update: {
          comentario_id?: string
          created_at?: string
          id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "painel_curtidas_comentario_id_fkey"
            columns: ["comentario_id"]
            isOneToOne: false
            referencedRelation: "painel_comentarios"
            referencedColumns: ["id"]
          },
        ]
      }
      painel_etapa_alertas: {
        Row: {
          ativo: boolean
          canal: string
          created_at: string
          etapa_id: string
          filial_id: string | null
          horas_apos_sla: number
          id: string
          nivel: number
          notificar_vendedor: boolean
          template_id: string | null
          updated_at: string
          usuario_ids: string[] | null
        }
        ComputedFields: never
        Insert: {
          ativo?: boolean
          canal?: string
          created_at?: string
          etapa_id: string
          filial_id?: string | null
          horas_apos_sla?: number
          id?: string
          nivel?: number
          notificar_vendedor?: boolean
          template_id?: string | null
          updated_at?: string
          usuario_ids?: string[] | null
        }
        Update: {
          ativo?: boolean
          canal?: string
          created_at?: string
          etapa_id?: string
          filial_id?: string | null
          horas_apos_sla?: number
          id?: string
          nivel?: number
          notificar_vendedor?: boolean
          template_id?: string | null
          updated_at?: string
          usuario_ids?: string[] | null
        }
        Relationships: [
          {
            foreignKeyName: "painel_etapa_alertas_etapa_id_fkey"
            columns: ["etapa_id"]
            isOneToOne: false
            referencedRelation: "painel_etapas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "painel_etapa_alertas_filial_id_fkey"
            columns: ["filial_id"]
            isOneToOne: false
            referencedRelation: "filiais"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "painel_etapa_alertas_template_id_fkey"
            columns: ["template_id"]
            isOneToOne: false
            referencedRelation: "message_templates"
            referencedColumns: ["id"]
          },
        ]
      }
      painel_etapas: {
        Row: {
          alerta_notificacoes: boolean
          alerta_notificacoes_template_id: string | null
          alerta_notificacoes_usuario_id: string | null
          alerta_whatsapp: boolean
          alerta_whatsapp_template_id: string | null
          alerta_whatsapp_usuario_id: string | null
          ativo: boolean
          controla_sla: boolean
          cor: string | null
          created_at: string
          id: string
          nome: string
          ordem: number
          ordem_entrada: string
          prazo_maximo_horas: number | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          alerta_notificacoes?: boolean
          alerta_notificacoes_template_id?: string | null
          alerta_notificacoes_usuario_id?: string | null
          alerta_whatsapp?: boolean
          alerta_whatsapp_template_id?: string | null
          alerta_whatsapp_usuario_id?: string | null
          ativo?: boolean
          controla_sla?: boolean
          cor?: string | null
          created_at?: string
          id?: string
          nome: string
          ordem?: number
          ordem_entrada?: string
          prazo_maximo_horas?: number | null
          updated_at?: string
        }
        Update: {
          alerta_notificacoes?: boolean
          alerta_notificacoes_template_id?: string | null
          alerta_notificacoes_usuario_id?: string | null
          alerta_whatsapp?: boolean
          alerta_whatsapp_template_id?: string | null
          alerta_whatsapp_usuario_id?: string | null
          ativo?: boolean
          controla_sla?: boolean
          cor?: string | null
          created_at?: string
          id?: string
          nome?: string
          ordem?: number
          ordem_entrada?: string
          prazo_maximo_horas?: number | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "painel_etapas_alerta_notificacoes_template_id_fkey"
            columns: ["alerta_notificacoes_template_id"]
            isOneToOne: false
            referencedRelation: "message_templates"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "painel_etapas_alerta_notificacoes_usuario_id_fkey"
            columns: ["alerta_notificacoes_usuario_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "painel_etapas_alerta_whatsapp_template_id_fkey"
            columns: ["alerta_whatsapp_template_id"]
            isOneToOne: false
            referencedRelation: "message_templates"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "painel_etapas_alerta_whatsapp_usuario_id_fkey"
            columns: ["alerta_whatsapp_usuario_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      painel_historico_etapas: {
        Row: {
          atraso_inicio_horas: number | null
          card_id: string
          created_at: string
          entrada_em: string
          etapa_id: string
          etapa_nome: string
          id: string
          saida_em: string | null
          sla_cumprido: boolean | null
          sla_previsto_horas: number | null
          tempo_real_horas: number | null
          usuario_id: string | null
        }
        ComputedFields: never
        Insert: {
          atraso_inicio_horas?: number | null
          card_id: string
          created_at?: string
          entrada_em?: string
          etapa_id: string
          etapa_nome: string
          id?: string
          saida_em?: string | null
          sla_cumprido?: boolean | null
          sla_previsto_horas?: number | null
          tempo_real_horas?: number | null
          usuario_id?: string | null
        }
        Update: {
          atraso_inicio_horas?: number | null
          card_id?: string
          created_at?: string
          entrada_em?: string
          etapa_id?: string
          etapa_nome?: string
          id?: string
          saida_em?: string | null
          sla_cumprido?: boolean | null
          sla_previsto_horas?: number | null
          tempo_real_horas?: number | null
          usuario_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "painel_historico_etapas_card_id_fkey"
            columns: ["card_id"]
            isOneToOne: false
            referencedRelation: "painel_atendimento"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "painel_historico_etapas_etapa_id_fkey"
            columns: ["etapa_id"]
            isOneToOne: false
            referencedRelation: "painel_etapas"
            referencedColumns: ["id"]
          },
        ]
      }
      painel_mencoes: {
        Row: {
          card_id: string
          comentario_id: string
          created_at: string
          id: string
          lido: boolean
          mencionado_por: string
          mencionado_user_id: string
        }
        ComputedFields: never
        Insert: {
          card_id: string
          comentario_id: string
          created_at?: string
          id?: string
          lido?: boolean
          mencionado_por: string
          mencionado_user_id: string
        }
        Update: {
          card_id?: string
          comentario_id?: string
          created_at?: string
          id?: string
          lido?: boolean
          mencionado_por?: string
          mencionado_user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "painel_mencoes_card_id_fkey"
            columns: ["card_id"]
            isOneToOne: false
            referencedRelation: "painel_atendimento"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "painel_mencoes_comentario_id_fkey"
            columns: ["comentario_id"]
            isOneToOne: false
            referencedRelation: "painel_comentarios"
            referencedColumns: ["id"]
          },
        ]
      }
      painel_seguidores: {
        Row: {
          card_id: string
          created_at: string
          id: string
          unfollowed_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          card_id: string
          created_at?: string
          id?: string
          unfollowed_at?: string | null
          user_id: string
        }
        Update: {
          card_id?: string
          created_at?: string
          id?: string
          unfollowed_at?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "painel_seguidores_card_id_fkey"
            columns: ["card_id"]
            isOneToOne: false
            referencedRelation: "painel_atendimento"
            referencedColumns: ["id"]
          },
        ]
      }
      painel_tecnicos: {
        Row: {
          card_id: string
          created_at: string
          id: string
          tecnico_id: string
        }
        ComputedFields: never
        Insert: {
          card_id: string
          created_at?: string
          id?: string
          tecnico_id: string
        }
        Update: {
          card_id?: string
          created_at?: string
          id?: string
          tecnico_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "painel_tecnicos_card_id_fkey"
            columns: ["card_id"]
            isOneToOne: false
            referencedRelation: "painel_atendimento"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "painel_tecnicos_tecnico_id_fkey"
            columns: ["tecnico_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      parcelas_implantacao: {
        Row: {
          contrato_financeiro_id: string
          contrato_origem_id: string | null
          created_at: string
          descricao: string
          id: string
          numero_parcelas: number
          observacao: string | null
          parcelas_pagas: number
          status: string
          valor_por_parcela: number
          valor_total: number
        }
        ComputedFields: never
        Insert: {
          contrato_financeiro_id: string
          contrato_origem_id?: string | null
          created_at?: string
          descricao: string
          id?: string
          numero_parcelas?: number
          observacao?: string | null
          parcelas_pagas?: number
          status?: string
          valor_por_parcela?: number
          valor_total?: number
        }
        Update: {
          contrato_financeiro_id?: string
          contrato_origem_id?: string | null
          created_at?: string
          descricao?: string
          id?: string
          numero_parcelas?: number
          observacao?: string | null
          parcelas_pagas?: number
          status?: string
          valor_por_parcela?: number
          valor_total?: number
        }
        Relationships: [
          {
            foreignKeyName: "parcelas_implantacao_contrato_financeiro_id_fkey"
            columns: ["contrato_financeiro_id"]
            isOneToOne: false
            referencedRelation: "contratos_financeiros"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "parcelas_implantacao_contrato_origem_id_fkey"
            columns: ["contrato_origem_id"]
            isOneToOne: false
            referencedRelation: "contratos"
            referencedColumns: ["id"]
          },
        ]
      }
      pedido_comentarios: {
        Row: {
          anexo_nome: string | null
          anexo_url: string | null
          anexos: Json | null
          created_at: string
          id: string
          parent_id: string | null
          pedido_id: string
          prioridade: string
          texto: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          anexo_nome?: string | null
          anexo_url?: string | null
          anexos?: Json | null
          created_at?: string
          id?: string
          parent_id?: string | null
          pedido_id: string
          prioridade?: string
          texto: string
          user_id: string
        }
        Update: {
          anexo_nome?: string | null
          anexo_url?: string | null
          anexos?: Json | null
          created_at?: string
          id?: string
          parent_id?: string | null
          pedido_id?: string
          prioridade?: string
          texto?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "pedido_comentarios_parent_id_fkey"
            columns: ["parent_id"]
            isOneToOne: false
            referencedRelation: "pedido_comentarios"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "pedido_comentarios_pedido_id_fkey"
            columns: ["pedido_id"]
            isOneToOne: false
            referencedRelation: "pedidos"
            referencedColumns: ["id"]
          },
        ]
      }
      pedido_curtidas: {
        Row: {
          comentario_id: string
          created_at: string
          id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          comentario_id: string
          created_at?: string
          id?: string
          user_id: string
        }
        Update: {
          comentario_id?: string
          created_at?: string
          id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "pedido_curtidas_comentario_id_fkey"
            columns: ["comentario_id"]
            isOneToOne: false
            referencedRelation: "pedido_comentarios"
            referencedColumns: ["id"]
          },
        ]
      }
      pedidos: {
        Row: {
          acrescimo_implantacao_tipo: string
          acrescimo_implantacao_valor: number
          acrescimo_mensalidade_tipo: string
          acrescimo_mensalidade_valor: number
          cliente_id: string
          comissao_implantacao_percentual: number | null
          comissao_implantacao_valor: number | null
          comissao_mensalidade_percentual: number | null
          comissao_mensalidade_valor: number | null
          comissao_percentual: number
          comissao_servico_percentual: number | null
          comissao_servico_valor: number | null
          comissao_valor: number
          contrato_id: string | null
          contrato_liberado: boolean
          created_at: string
          data_entrada_fila: string | null
          desconto_implantacao_tipo: string
          desconto_implantacao_valor: number
          desconto_mensalidade_tipo: string
          desconto_mensalidade_valor: number
          dia_mensalidade: number | null
          filial_id: string
          financeiro_aprovado_em: string | null
          financeiro_aprovado_por: string | null
          financeiro_motivo: string | null
          financeiro_status: string
          id: string
          modulos_adicionais: Json | null
          motivo_desconto: string | null
          numero_exibicao: string
          numero_registro: number
          observacoes: string | null
          pagamento_implantacao_desconto_percentual: number | null
          pagamento_implantacao_forma: string | null
          pagamento_implantacao_observacao: string | null
          pagamento_implantacao_parcelas: number | null
          pagamento_mensalidade_desconto_percentual: number | null
          pagamento_mensalidade_forma: string | null
          pagamento_mensalidade_observacao: string | null
          pagamento_mensalidade_parcelas: number | null
          plano_id: string
          segmento_id: string | null
          servicos_pedido: Json | null
          status_pedido: string
          tipo_atendimento: string | null
          tipo_pedido: string
          updated_at: string
          valor_implantacao: number
          valor_implantacao_final: number
          valor_implantacao_original: number
          valor_mensalidade: number
          valor_mensalidade_final: number
          valor_mensalidade_original: number
          valor_total: number
          vendedor_id: string
        }
        ComputedFields: never
        Insert: {
          acrescimo_implantacao_tipo?: string
          acrescimo_implantacao_valor?: number
          acrescimo_mensalidade_tipo?: string
          acrescimo_mensalidade_valor?: number
          cliente_id: string
          comissao_implantacao_percentual?: number | null
          comissao_implantacao_valor?: number | null
          comissao_mensalidade_percentual?: number | null
          comissao_mensalidade_valor?: number | null
          comissao_percentual?: number
          comissao_servico_percentual?: number | null
          comissao_servico_valor?: number | null
          comissao_valor?: number
          contrato_id?: string | null
          contrato_liberado?: boolean
          created_at?: string
          data_entrada_fila?: string | null
          desconto_implantacao_tipo?: string
          desconto_implantacao_valor?: number
          desconto_mensalidade_tipo?: string
          desconto_mensalidade_valor?: number
          dia_mensalidade?: number | null
          filial_id: string
          financeiro_aprovado_em?: string | null
          financeiro_aprovado_por?: string | null
          financeiro_motivo?: string | null
          financeiro_status?: string
          id?: string
          modulos_adicionais?: Json | null
          motivo_desconto?: string | null
          numero_exibicao?: string
          numero_registro?: number
          observacoes?: string | null
          pagamento_implantacao_desconto_percentual?: number | null
          pagamento_implantacao_forma?: string | null
          pagamento_implantacao_observacao?: string | null
          pagamento_implantacao_parcelas?: number | null
          pagamento_mensalidade_desconto_percentual?: number | null
          pagamento_mensalidade_forma?: string | null
          pagamento_mensalidade_observacao?: string | null
          pagamento_mensalidade_parcelas?: number | null
          plano_id: string
          segmento_id?: string | null
          servicos_pedido?: Json | null
          status_pedido?: string
          tipo_atendimento?: string | null
          tipo_pedido?: string
          updated_at?: string
          valor_implantacao?: number
          valor_implantacao_final?: number
          valor_implantacao_original?: number
          valor_mensalidade?: number
          valor_mensalidade_final?: number
          valor_mensalidade_original?: number
          valor_total?: number
          vendedor_id: string
        }
        Update: {
          acrescimo_implantacao_tipo?: string
          acrescimo_implantacao_valor?: number
          acrescimo_mensalidade_tipo?: string
          acrescimo_mensalidade_valor?: number
          cliente_id?: string
          comissao_implantacao_percentual?: number | null
          comissao_implantacao_valor?: number | null
          comissao_mensalidade_percentual?: number | null
          comissao_mensalidade_valor?: number | null
          comissao_percentual?: number
          comissao_servico_percentual?: number | null
          comissao_servico_valor?: number | null
          comissao_valor?: number
          contrato_id?: string | null
          contrato_liberado?: boolean
          created_at?: string
          data_entrada_fila?: string | null
          desconto_implantacao_tipo?: string
          desconto_implantacao_valor?: number
          desconto_mensalidade_tipo?: string
          desconto_mensalidade_valor?: number
          dia_mensalidade?: number | null
          filial_id?: string
          financeiro_aprovado_em?: string | null
          financeiro_aprovado_por?: string | null
          financeiro_motivo?: string | null
          financeiro_status?: string
          id?: string
          modulos_adicionais?: Json | null
          motivo_desconto?: string | null
          numero_exibicao?: string
          numero_registro?: number
          observacoes?: string | null
          pagamento_implantacao_desconto_percentual?: number | null
          pagamento_implantacao_forma?: string | null
          pagamento_implantacao_observacao?: string | null
          pagamento_implantacao_parcelas?: number | null
          pagamento_mensalidade_desconto_percentual?: number | null
          pagamento_mensalidade_forma?: string | null
          pagamento_mensalidade_observacao?: string | null
          pagamento_mensalidade_parcelas?: number | null
          plano_id?: string
          segmento_id?: string | null
          servicos_pedido?: Json | null
          status_pedido?: string
          tipo_atendimento?: string | null
          tipo_pedido?: string
          updated_at?: string
          valor_implantacao?: number
          valor_implantacao_final?: number
          valor_implantacao_original?: number
          valor_mensalidade?: number
          valor_mensalidade_final?: number
          valor_mensalidade_original?: number
          valor_total?: number
          vendedor_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "pedidos_cliente_id_fkey"
            columns: ["cliente_id"]
            isOneToOne: false
            referencedRelation: "clientes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "pedidos_filial_id_fkey"
            columns: ["filial_id"]
            isOneToOne: false
            referencedRelation: "filiais"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "pedidos_plano_id_fkey"
            columns: ["plano_id"]
            isOneToOne: false
            referencedRelation: "planos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "pedidos_segmento_id_fkey"
            columns: ["segmento_id"]
            isOneToOne: false
            referencedRelation: "segmentos"
            referencedColumns: ["id"]
          },
        ]
      }
      plano_modulos: {
        Row: {
          duracao_minutos: number | null
          id: string
          inclui_treinamento: boolean
          incluso_no_plano: boolean
          modulo_id: string
          obrigatorio: boolean
          ordem: number
          plano_id: string
        }
        ComputedFields: never
        Insert: {
          duracao_minutos?: number | null
          id?: string
          inclui_treinamento?: boolean
          incluso_no_plano?: boolean
          modulo_id: string
          obrigatorio?: boolean
          ordem?: number
          plano_id: string
        }
        Update: {
          duracao_minutos?: number | null
          id?: string
          inclui_treinamento?: boolean
          incluso_no_plano?: boolean
          modulo_id?: string
          obrigatorio?: boolean
          ordem?: number
          plano_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "plano_modulos_modulo_id_fkey"
            columns: ["modulo_id"]
            isOneToOne: false
            referencedRelation: "modulos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "plano_modulos_plano_id_fkey"
            columns: ["plano_id"]
            isOneToOne: false
            referencedRelation: "planos"
            referencedColumns: ["id"]
          },
        ]
      }
      planos: {
        Row: {
          ativo: boolean
          created_at: string
          descricao: string | null
          fornecedor_id: string | null
          id: string
          nome: string
          ordem: number
          valor_implantacao_padrao: number
          valor_mensalidade_padrao: number
        }
        ComputedFields: never
        Insert: {
          ativo?: boolean
          created_at?: string
          descricao?: string | null
          fornecedor_id?: string | null
          id?: string
          nome: string
          ordem?: number
          valor_implantacao_padrao?: number
          valor_mensalidade_padrao?: number
        }
        Update: {
          ativo?: boolean
          created_at?: string
          descricao?: string | null
          fornecedor_id?: string | null
          id?: string
          nome?: string
          ordem?: number
          valor_implantacao_padrao?: number
          valor_mensalidade_padrao?: number
        }
        Relationships: [
          {
            foreignKeyName: "planos_fornecedor_id_fkey"
            columns: ["fornecedor_id"]
            isOneToOne: false
            referencedRelation: "fornecedores"
            referencedColumns: ["id"]
          },
        ]
      }
      precos_filial: {
        Row: {
          created_at: string
          filial_id: string
          id: string
          referencia_id: string
          tipo: string
          updated_at: string
          valor_implantacao: number
          valor_mensalidade: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          filial_id: string
          id?: string
          referencia_id: string
          tipo: string
          updated_at?: string
          valor_implantacao?: number
          valor_mensalidade?: number
        }
        Update: {
          created_at?: string
          filial_id?: string
          id?: string
          referencia_id?: string
          tipo?: string
          updated_at?: string
          valor_implantacao?: number
          valor_mensalidade?: number
        }
        Relationships: [
          {
            foreignKeyName: "precos_filial_filial_id_fkey"
            columns: ["filial_id"]
            isOneToOne: false
            referencedRelation: "filiais"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          acesso_global: boolean
          active: boolean
          avatar_url: string | null
          chat_last_heartbeat: string | null
          chat_status: string | null
          comissao_implantacao_percentual: number | null
          comissao_mensalidade_percentual: number | null
          comissao_percentual: number | null
          comissao_servico_percentual: number | null
          created_at: string
          desconto_limite_implantacao: number | null
          desconto_limite_mensalidade: number | null
          deve_trocar_senha: boolean
          email: string
          filial: string | null
          filial_favorita_id: string | null
          filial_id: string | null
          full_name: string
          funil_favorito_id: string | null
          gestor_desconto: boolean | null
          id: string
          is_atendente_chat: boolean | null
          is_tecnico: boolean
          is_vendedor: boolean
          mesa_favorita_id: string | null
          permite_cancelar_projeto: boolean
          permite_enviar_espelho_whatsapp: boolean
          permite_resetar_projeto: boolean
          permite_ver_valores_projeto: boolean
          permitir_cnpj_duplicado: boolean | null
          recebe_comissao: boolean
          setor_id: string | null
          telefone: string | null
          telegram_id: number | null
          tipo_tecnico: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          acesso_global?: boolean
          active?: boolean
          avatar_url?: string | null
          chat_last_heartbeat?: string | null
          chat_status?: string | null
          comissao_implantacao_percentual?: number | null
          comissao_mensalidade_percentual?: number | null
          comissao_percentual?: number | null
          comissao_servico_percentual?: number | null
          created_at?: string
          desconto_limite_implantacao?: number | null
          desconto_limite_mensalidade?: number | null
          deve_trocar_senha?: boolean
          email: string
          filial?: string | null
          filial_favorita_id?: string | null
          filial_id?: string | null
          full_name: string
          funil_favorito_id?: string | null
          gestor_desconto?: boolean | null
          id?: string
          is_atendente_chat?: boolean | null
          is_tecnico?: boolean
          is_vendedor?: boolean
          mesa_favorita_id?: string | null
          permite_cancelar_projeto?: boolean
          permite_enviar_espelho_whatsapp?: boolean
          permite_resetar_projeto?: boolean
          permite_ver_valores_projeto?: boolean
          permitir_cnpj_duplicado?: boolean | null
          recebe_comissao?: boolean
          setor_id?: string | null
          telefone?: string | null
          telegram_id?: number | null
          tipo_tecnico?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          acesso_global?: boolean
          active?: boolean
          avatar_url?: string | null
          chat_last_heartbeat?: string | null
          chat_status?: string | null
          comissao_implantacao_percentual?: number | null
          comissao_mensalidade_percentual?: number | null
          comissao_percentual?: number | null
          comissao_servico_percentual?: number | null
          created_at?: string
          desconto_limite_implantacao?: number | null
          desconto_limite_mensalidade?: number | null
          deve_trocar_senha?: boolean
          email?: string
          filial?: string | null
          filial_favorita_id?: string | null
          filial_id?: string | null
          full_name?: string
          funil_favorito_id?: string | null
          gestor_desconto?: boolean | null
          id?: string
          is_atendente_chat?: boolean | null
          is_tecnico?: boolean
          is_vendedor?: boolean
          mesa_favorita_id?: string | null
          permite_cancelar_projeto?: boolean
          permite_enviar_espelho_whatsapp?: boolean
          permite_resetar_projeto?: boolean
          permite_ver_valores_projeto?: boolean
          permitir_cnpj_duplicado?: boolean | null
          recebe_comissao?: boolean
          setor_id?: string | null
          telefone?: string | null
          telegram_id?: number | null
          tipo_tecnico?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "profiles_filial_favorita_id_fkey"
            columns: ["filial_favorita_id"]
            isOneToOne: false
            referencedRelation: "filiais"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "profiles_filial_id_fkey"
            columns: ["filial_id"]
            isOneToOne: false
            referencedRelation: "filiais"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "profiles_funil_favorito_id_fkey"
            columns: ["funil_favorito_id"]
            isOneToOne: false
            referencedRelation: "crm_funis"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "profiles_mesa_favorita_id_fkey"
            columns: ["mesa_favorita_id"]
            isOneToOne: false
            referencedRelation: "mesas_atendimento"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "profiles_setor_id_fkey"
            columns: ["setor_id"]
            isOneToOne: false
            referencedRelation: "setores"
            referencedColumns: ["id"]
          },
        ]
      }
      projetos_cancelados: {
        Row: {
          cancelado_em: string
          cancelado_por: string
          card_id: string
          cliente_id: string
          cliente_nome: string | null
          contrato_id: string
          contrato_numero: string | null
          created_at: string
          filial_id: string
          id: string
          motivo: string
          plano_nome: string | null
          tipo_operacao: string | null
        }
        ComputedFields: never
        Insert: {
          cancelado_em?: string
          cancelado_por: string
          card_id: string
          cliente_id: string
          cliente_nome?: string | null
          contrato_id: string
          contrato_numero?: string | null
          created_at?: string
          filial_id: string
          id?: string
          motivo: string
          plano_nome?: string | null
          tipo_operacao?: string | null
        }
        Update: {
          cancelado_em?: string
          cancelado_por?: string
          card_id?: string
          cliente_id?: string
          cliente_nome?: string | null
          contrato_id?: string
          contrato_numero?: string | null
          created_at?: string
          filial_id?: string
          id?: string
          motivo?: string
          plano_nome?: string | null
          tipo_operacao?: string | null
        }
        Relationships: []
      }
      r2_config: {
        Row: {
          access_key_id: string | null
          ativo: boolean | null
          bucket_name: string | null
          created_at: string | null
          endpoint: string | null
          id: string
          public_url: string | null
          secret_access_key: string | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          access_key_id?: string | null
          ativo?: boolean | null
          bucket_name?: string | null
          created_at?: string | null
          endpoint?: string | null
          id?: string
          public_url?: string | null
          secret_access_key?: string | null
          updated_at?: string | null
        }
        Update: {
          access_key_id?: string | null
          ativo?: boolean | null
          bucket_name?: string | null
          created_at?: string | null
          endpoint?: string | null
          id?: string
          public_url?: string | null
          secret_access_key?: string | null
          updated_at?: string | null
        }
        Relationships: []
      }
      role_permissions: {
        Row: {
          ativo: boolean
          created_at: string
          id: string
          permissao: string
          role: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          ativo?: boolean
          created_at?: string
          id?: string
          permissao: string
          role: string
          updated_at?: string
        }
        Update: {
          ativo?: boolean
          created_at?: string
          id?: string
          permissao?: string
          role?: string
          updated_at?: string
        }
        Relationships: []
      }
      segmentos: {
        Row: {
          ativo: boolean
          created_at: string
          filial_id: string | null
          id: string
          nome: string
        }
        ComputedFields: never
        Insert: {
          ativo?: boolean
          created_at?: string
          filial_id?: string | null
          id?: string
          nome: string
        }
        Update: {
          ativo?: boolean
          created_at?: string
          filial_id?: string | null
          id?: string
          nome?: string
        }
        Relationships: [
          {
            foreignKeyName: "segmentos_filial_id_fkey"
            columns: ["filial_id"]
            isOneToOne: false
            referencedRelation: "filiais"
            referencedColumns: ["id"]
          },
        ]
      }
      servicos: {
        Row: {
          ativo: boolean
          created_at: string
          descricao: string | null
          id: string
          nome: string
          unidade_medida: string
          updated_at: string
          valor: number
        }
        ComputedFields: never
        Insert: {
          ativo?: boolean
          created_at?: string
          descricao?: string | null
          id?: string
          nome: string
          unidade_medida?: string
          updated_at?: string
          valor?: number
        }
        Update: {
          ativo?: boolean
          created_at?: string
          descricao?: string | null
          id?: string
          nome?: string
          unidade_medida?: string
          updated_at?: string
          valor?: number
        }
        Relationships: []
      }
      setores: {
        Row: {
          ativo: boolean
          created_at: string
          descricao: string | null
          id: string
          instance_name: string | null
          nome: string
          telefone: string | null
          updated_at: string
          usuario_id: string | null
        }
        ComputedFields: never
        Insert: {
          ativo?: boolean
          created_at?: string
          descricao?: string | null
          id?: string
          instance_name?: string | null
          nome: string
          telefone?: string | null
          updated_at?: string
          usuario_id?: string | null
        }
        Update: {
          ativo?: boolean
          created_at?: string
          descricao?: string | null
          id?: string
          instance_name?: string | null
          nome?: string
          telefone?: string | null
          updated_at?: string
          usuario_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "setores_usuario_id_fkey"
            columns: ["usuario_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["user_id"]
          },
        ]
      }
      sicredi_boletos: {
        Row: {
          carteira: string | null
          codigo_barras: string | null
          codigo_beneficiario: string | null
          cooperativa: string | null
          created_at: string
          data_vencimento: string | null
          fatura_id: string | null
          filial_id: string | null
          id: string
          linha_digitavel: string | null
          liquidado_em: string | null
          movimento_webhook: string | null
          nosso_numero: string
          payload_emissao: Json | null
          pdf_url: string | null
          posto: string | null
          qrcode_pix: string | null
          seu_numero: string | null
          status: string
          txid: string | null
          updated_at: string
          valor: number | null
          valor_liquidacao: number | null
        }
        ComputedFields: never
        Insert: {
          carteira?: string | null
          codigo_barras?: string | null
          codigo_beneficiario?: string | null
          cooperativa?: string | null
          created_at?: string
          data_vencimento?: string | null
          fatura_id?: string | null
          filial_id?: string | null
          id?: string
          linha_digitavel?: string | null
          liquidado_em?: string | null
          movimento_webhook?: string | null
          nosso_numero: string
          payload_emissao?: Json | null
          pdf_url?: string | null
          posto?: string | null
          qrcode_pix?: string | null
          seu_numero?: string | null
          status?: string
          txid?: string | null
          updated_at?: string
          valor?: number | null
          valor_liquidacao?: number | null
        }
        Update: {
          carteira?: string | null
          codigo_barras?: string | null
          codigo_beneficiario?: string | null
          cooperativa?: string | null
          created_at?: string
          data_vencimento?: string | null
          fatura_id?: string | null
          filial_id?: string | null
          id?: string
          linha_digitavel?: string | null
          liquidado_em?: string | null
          movimento_webhook?: string | null
          nosso_numero?: string
          payload_emissao?: Json | null
          pdf_url?: string | null
          posto?: string | null
          qrcode_pix?: string | null
          seu_numero?: string | null
          status?: string
          txid?: string | null
          updated_at?: string
          valor?: number | null
          valor_liquidacao?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "sicredi_boletos_fatura_id_fkey"
            columns: ["fatura_id"]
            isOneToOne: false
            referencedRelation: "faturas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "sicredi_boletos_filial_id_fkey"
            columns: ["filial_id"]
            isOneToOne: false
            referencedRelation: "filiais"
            referencedColumns: ["id"]
          },
        ]
      }
      sicredi_tokens: {
        Row: {
          access_token: string
          ambiente: string
          expires_at: string
          refresh_expires_at: string
          refresh_token: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          access_token: string
          ambiente: string
          expires_at: string
          refresh_expires_at: string
          refresh_token: string
          updated_at?: string
        }
        Update: {
          access_token?: string
          ambiente?: string
          expires_at?: string
          refresh_expires_at?: string
          refresh_token?: string
          updated_at?: string
        }
        Relationships: []
      }
      sicredi_webhook_eventos: {
        Row: {
          created_at: string
          id: string
          id_evento_webhook: string | null
          movimento: string | null
          nosso_numero: string | null
          payload: NonNullable<Json>
          recebido_em: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          id_evento_webhook?: string | null
          movimento?: string | null
          nosso_numero?: string | null
          payload: NonNullable<Json>
          recebido_em?: string
        }
        Update: {
          created_at?: string
          id?: string
          id_evento_webhook?: string | null
          movimento?: string | null
          nosso_numero?: string | null
          payload?: NonNullable<Json>
          recebido_em?: string
        }
        Relationships: []
      }
      solicitacoes_desconto: {
        Row: {
          aprovado_em: string | null
          aprovado_por: string | null
          created_at: string
          desconto_implantacao_percentual: number
          desconto_implantacao_tipo: string
          desconto_implantacao_valor: number
          desconto_mensalidade_percentual: number
          desconto_mensalidade_tipo: string
          desconto_mensalidade_valor: number
          id: string
          motivo_reprovacao: string | null
          observacoes: string | null
          pedido_id: string
          status: string
          updated_at: string
          vendedor_id: string
        }
        ComputedFields: never
        Insert: {
          aprovado_em?: string | null
          aprovado_por?: string | null
          created_at?: string
          desconto_implantacao_percentual?: number
          desconto_implantacao_tipo?: string
          desconto_implantacao_valor?: number
          desconto_mensalidade_percentual?: number
          desconto_mensalidade_tipo?: string
          desconto_mensalidade_valor?: number
          id?: string
          motivo_reprovacao?: string | null
          observacoes?: string | null
          pedido_id: string
          status?: string
          updated_at?: string
          vendedor_id: string
        }
        Update: {
          aprovado_em?: string | null
          aprovado_por?: string | null
          created_at?: string
          desconto_implantacao_percentual?: number
          desconto_implantacao_tipo?: string
          desconto_implantacao_valor?: number
          desconto_mensalidade_percentual?: number
          desconto_mensalidade_tipo?: string
          desconto_mensalidade_valor?: number
          id?: string
          motivo_reprovacao?: string | null
          observacoes?: string | null
          pedido_id?: string
          status?: string
          updated_at?: string
          vendedor_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "solicitacoes_desconto_pedido_id_fkey"
            columns: ["pedido_id"]
            isOneToOne: true
            referencedRelation: "pedidos"
            referencedColumns: ["id"]
          },
        ]
      }
      telegram_bot_acessos: {
        Row: {
          ativo: boolean
          bot_id: string
          created_at: string
          id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          ativo?: boolean
          bot_id: string
          created_at?: string
          id?: string
          user_id: string
        }
        Update: {
          ativo?: boolean
          bot_id?: string
          created_at?: string
          id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "telegram_bot_acessos_bot_id_fkey"
            columns: ["bot_id"]
            isOneToOne: false
            referencedRelation: "telegram_bots"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "telegram_bot_acessos_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["user_id"]
          },
        ]
      }
      telegram_bots: {
        Row: {
          ativo: boolean
          created_at: string
          id: string
          nome: string
          slug: string
        }
        ComputedFields: never
        Insert: {
          ativo?: boolean
          created_at?: string
          id?: string
          nome: string
          slug: string
        }
        Update: {
          ativo?: boolean
          created_at?: string
          id?: string
          nome?: string
          slug?: string
        }
        Relationships: []
      }
      telegram_memoria: {
        Row: {
          cnpj_fornecedor: string
          created_at: string
          fornecedor_id: string | null
          id: string
          observacao_chave: string | null
          plano_conta_id: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          cnpj_fornecedor: string
          created_at?: string
          fornecedor_id?: string | null
          id?: string
          observacao_chave?: string | null
          plano_conta_id?: string | null
          updated_at?: string
        }
        Update: {
          cnpj_fornecedor?: string
          created_at?: string
          fornecedor_id?: string | null
          id?: string
          observacao_chave?: string | null
          plano_conta_id?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "telegram_memoria_fornecedor_id_fkey"
            columns: ["fornecedor_id"]
            isOneToOne: false
            referencedRelation: "fornecedores"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "telegram_memoria_plano_conta_id_fkey"
            columns: ["plano_conta_id"]
            isOneToOne: false
            referencedRelation: "fin_plano_contas"
            referencedColumns: ["id"]
          },
        ]
      }
      telegram_pendencias: {
        Row: {
          anexo_url: string | null
          centro_custo_id: string | null
          chat_id: number
          conta_financeira_id: string | null
          created_at: string
          dados_extraidos: Json | null
          etapa: string
          filial_id: string | null
          forma_pagamento_id: string | null
          fornecedor_id: string | null
          fornecedor_nome: string | null
          id: string
          message_id: number | null
          observacao_usuario: string | null
          plano_conta_escolhido_id: string | null
          plano_conta_id: string | null
          plano_conta_sugerido_id: string | null
          plano_pagina: number
          status: string
          updated_at: string
          user_id: number
        }
        ComputedFields: never
        Insert: {
          anexo_url?: string | null
          centro_custo_id?: string | null
          chat_id: number
          conta_financeira_id?: string | null
          created_at?: string
          dados_extraidos?: Json | null
          etapa?: string
          filial_id?: string | null
          forma_pagamento_id?: string | null
          fornecedor_id?: string | null
          fornecedor_nome?: string | null
          id?: string
          message_id?: number | null
          observacao_usuario?: string | null
          plano_conta_escolhido_id?: string | null
          plano_conta_id?: string | null
          plano_conta_sugerido_id?: string | null
          plano_pagina?: number
          status?: string
          updated_at?: string
          user_id: number
        }
        Update: {
          anexo_url?: string | null
          centro_custo_id?: string | null
          chat_id?: number
          conta_financeira_id?: string | null
          created_at?: string
          dados_extraidos?: Json | null
          etapa?: string
          filial_id?: string | null
          forma_pagamento_id?: string | null
          fornecedor_id?: string | null
          fornecedor_nome?: string | null
          id?: string
          message_id?: number | null
          observacao_usuario?: string | null
          plano_conta_escolhido_id?: string | null
          plano_conta_id?: string | null
          plano_conta_sugerido_id?: string | null
          plano_pagina?: number
          status?: string
          updated_at?: string
          user_id?: number
        }
        Relationships: []
      }
      template_clauses: {
        Row: {
          ativo: boolean
          clause_id: string | null
          conteudo_html: string
          created_at: string
          id: string
          ordem: number
          template_id: string
          titulo: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          ativo?: boolean
          clause_id?: string | null
          conteudo_html?: string
          created_at?: string
          id?: string
          ordem?: number
          template_id: string
          titulo: string
          updated_at?: string
        }
        Update: {
          ativo?: boolean
          clause_id?: string | null
          conteudo_html?: string
          created_at?: string
          id?: string
          ordem?: number
          template_id?: string
          titulo?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "template_clauses_clause_id_fkey"
            columns: ["clause_id"]
            isOneToOne: false
            referencedRelation: "contract_clauses"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "template_clauses_template_id_fkey"
            columns: ["template_id"]
            isOneToOne: false
            referencedRelation: "document_templates"
            referencedColumns: ["id"]
          },
        ]
      }
      ticket_anexos: {
        Row: {
          comentario_id: string | null
          created_at: string
          id: string
          nome: string
          tamanho_bytes: number | null
          ticket_id: string
          tipo_mime: string | null
          uploaded_by: string | null
          url: string
        }
        ComputedFields: never
        Insert: {
          comentario_id?: string | null
          created_at?: string
          id?: string
          nome: string
          tamanho_bytes?: number | null
          ticket_id: string
          tipo_mime?: string | null
          uploaded_by?: string | null
          url: string
        }
        Update: {
          comentario_id?: string | null
          created_at?: string
          id?: string
          nome?: string
          tamanho_bytes?: number | null
          ticket_id?: string
          tipo_mime?: string | null
          uploaded_by?: string | null
          url?: string
        }
        Relationships: [
          {
            foreignKeyName: "ticket_anexos_comentario_id_fkey"
            columns: ["comentario_id"]
            isOneToOne: false
            referencedRelation: "ticket_comentarios"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ticket_anexos_ticket_id_fkey"
            columns: ["ticket_id"]
            isOneToOne: false
            referencedRelation: "tickets"
            referencedColumns: ["id"]
          },
        ]
      }
      ticket_comentarios: {
        Row: {
          anexos: Json | null
          conteudo: string
          created_at: string
          id: string
          metadata: Json | null
          parent_id: string | null
          ticket_id: string
          tipo: string
          user_id: string | null
          visibilidade: string
        }
        ComputedFields: never
        Insert: {
          anexos?: Json | null
          conteudo?: string
          created_at?: string
          id?: string
          metadata?: Json | null
          parent_id?: string | null
          ticket_id: string
          tipo?: string
          user_id?: string | null
          visibilidade?: string
        }
        Update: {
          anexos?: Json | null
          conteudo?: string
          created_at?: string
          id?: string
          metadata?: Json | null
          parent_id?: string | null
          ticket_id?: string
          tipo?: string
          user_id?: string | null
          visibilidade?: string
        }
        Relationships: [
          {
            foreignKeyName: "ticket_comentarios_parent_id_fkey"
            columns: ["parent_id"]
            isOneToOne: false
            referencedRelation: "ticket_comentarios"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ticket_comentarios_ticket_id_fkey"
            columns: ["ticket_id"]
            isOneToOne: false
            referencedRelation: "tickets"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ticket_comentarios_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["user_id"]
          },
        ]
      }
      ticket_curtidas: {
        Row: {
          comentario_id: string
          created_at: string
          id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          comentario_id: string
          created_at?: string
          id?: string
          user_id: string
        }
        Update: {
          comentario_id?: string
          created_at?: string
          id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "ticket_curtidas_comentario_id_fkey"
            columns: ["comentario_id"]
            isOneToOne: false
            referencedRelation: "ticket_comentarios"
            referencedColumns: ["id"]
          },
        ]
      }
      ticket_seguidores: {
        Row: {
          created_at: string
          id: string
          ticket_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          ticket_id: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          ticket_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "ticket_seguidores_ticket_id_fkey"
            columns: ["ticket_id"]
            isOneToOne: false
            referencedRelation: "tickets"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ticket_seguidores_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["user_id"]
          },
        ]
      }
      ticket_vinculos: {
        Row: {
          created_at: string
          id: string
          ticket_id: string
          ticket_vinculado_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          ticket_id: string
          ticket_vinculado_id: string
        }
        Update: {
          created_at?: string
          id?: string
          ticket_id?: string
          ticket_vinculado_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "ticket_vinculos_ticket_id_fkey"
            columns: ["ticket_id"]
            isOneToOne: false
            referencedRelation: "tickets"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ticket_vinculos_ticket_vinculado_id_fkey"
            columns: ["ticket_vinculado_id"]
            isOneToOne: false
            referencedRelation: "tickets"
            referencedColumns: ["id"]
          },
        ]
      }
      tickets: {
        Row: {
          cliente_id: string | null
          contrato_id: string | null
          created_at: string
          criado_por: string | null
          descricao_html: string
          id: string
          mesa: string
          modo: string
          numero_exibicao: string
          numero_registro: number
          origem: string
          previsao_entrega: string | null
          prioridade: string
          responsavel_id: string | null
          sla_deadline: string | null
          sla_horas: number
          status: string
          tags: string[] | null
          ticket_pai_id: string | null
          tipo_atendimento_id: string | null
          titulo: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          cliente_id?: string | null
          contrato_id?: string | null
          created_at?: string
          criado_por?: string | null
          descricao_html?: string
          id?: string
          mesa?: string
          modo?: string
          numero_exibicao?: string
          numero_registro?: number
          origem?: string
          previsao_entrega?: string | null
          prioridade?: string
          responsavel_id?: string | null
          sla_deadline?: string | null
          sla_horas?: number
          status?: string
          tags?: string[] | null
          ticket_pai_id?: string | null
          tipo_atendimento_id?: string | null
          titulo: string
          updated_at?: string
        }
        Update: {
          cliente_id?: string | null
          contrato_id?: string | null
          created_at?: string
          criado_por?: string | null
          descricao_html?: string
          id?: string
          mesa?: string
          modo?: string
          numero_exibicao?: string
          numero_registro?: number
          origem?: string
          previsao_entrega?: string | null
          prioridade?: string
          responsavel_id?: string | null
          sla_deadline?: string | null
          sla_horas?: number
          status?: string
          tags?: string[] | null
          ticket_pai_id?: string | null
          tipo_atendimento_id?: string | null
          titulo?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "tickets_cliente_id_fkey"
            columns: ["cliente_id"]
            isOneToOne: false
            referencedRelation: "clientes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tickets_contrato_id_fkey"
            columns: ["contrato_id"]
            isOneToOne: false
            referencedRelation: "contratos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tickets_ticket_pai_id_fkey"
            columns: ["ticket_pai_id"]
            isOneToOne: false
            referencedRelation: "tickets"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tickets_tipo_atendimento_id_fkey"
            columns: ["tipo_atendimento_id"]
            isOneToOne: false
            referencedRelation: "helpdesk_tipos_atendimento"
            referencedColumns: ["id"]
          },
        ]
      }
      user_roles: {
        Row: {
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
      usuario_filiais: {
        Row: {
          created_at: string
          filial_id: string
          id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          filial_id: string
          id?: string
          user_id: string
        }
        Update: {
          created_at?: string
          filial_id?: string
          id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "usuario_filiais_filial_id_fkey"
            columns: ["filial_id"]
            isOneToOne: false
            referencedRelation: "filiais"
            referencedColumns: ["id"]
          },
        ]
      }
      usuario_mesas: {
        Row: {
          created_at: string
          id: string
          mesa_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          mesa_id: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          mesa_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "usuario_mesas_mesa_id_fkey"
            columns: ["mesa_id"]
            isOneToOne: false
            referencedRelation: "mesas_atendimento"
            referencedColumns: ["id"]
          },
        ]
      }
      webhook_events: {
        Row: {
          event_id: string
          id: string
          ip_address: string | null
          payload: Json | null
          processed_at: string
          source: string
        }
        ComputedFields: never
        Insert: {
          event_id: string
          id?: string
          ip_address?: string | null
          payload?: Json | null
          processed_at?: string
          source: string
        }
        Update: {
          event_id?: string
          id?: string
          ip_address?: string | null
          payload?: Json | null
          processed_at?: string
          source?: string
        }
        Relationships: []
      }
      whatsapp_meta_numeros: {
        Row: {
          access_token: string
          apelido: string
          ativo: boolean
          coexistencia: boolean
          created_at: string
          display_name: string | null
          filial_id: string | null
          id: string
          padrao: boolean
          phone_number: string | null
          phone_number_id: string
          status: string
          updated_at: string
          waba_id: string
        }
        ComputedFields: never
        Insert: {
          access_token: string
          apelido: string
          ativo?: boolean
          coexistencia?: boolean
          created_at?: string
          display_name?: string | null
          filial_id?: string | null
          id?: string
          padrao?: boolean
          phone_number?: string | null
          phone_number_id: string
          status?: string
          updated_at?: string
          waba_id: string
        }
        Update: {
          access_token?: string
          apelido?: string
          ativo?: boolean
          coexistencia?: boolean
          created_at?: string
          display_name?: string | null
          filial_id?: string | null
          id?: string
          padrao?: boolean
          phone_number?: string | null
          phone_number_id?: string
          status?: string
          updated_at?: string
          waba_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "whatsapp_meta_numeros_filial_id_fkey"
            columns: ["filial_id"]
            isOneToOne: false
            referencedRelation: "filiais"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      profiles_comissoes: {
        Row: {
          comissao_implantacao_percentual: number | null
          comissao_mensalidade_percentual: number | null
          comissao_percentual: number | null
          comissao_servico_percentual: number | null
          desconto_limite_implantacao: number | null
          desconto_limite_mensalidade: number | null
          user_id: string | null
        }
        ComputedFields: never
        Relationships: []
      }
    }
    Functions: {
      can_access_ticket: { Args: { _ticket_id: string }; Returns: boolean }
      check_login_blocked: { Args: { p_email: string }; Returns: boolean }
      criar_conversa_direta: {
        Args: { p_target_user_id: string }
        Returns: string
      }
      criar_conversa_grupo: {
        Args: { p_nome: string; p_participantes: string[] }
        Returns: string
      }
      fn_listar_crons_contaazul: {
        Args: Record<PropertyKey, never>
        Returns: {
          active: boolean
          jobname: string
          schedule: string
        }[]
      }
      fn_profiles_comissoes: {
        Args: Record<PropertyKey, never>
        Returns: {
          comissao_implantacao_percentual: number
          comissao_mensalidade_percentual: number
          comissao_percentual: number
          comissao_servico_percentual: number
          desconto_limite_implantacao: number
          desconto_limite_mensalidade: number
          user_id: string
        }[]
      }
      fn_recriar_crons_contaazul: {
        Args: { p_apikey: string; p_horarios: string[] }
        Returns: undefined
      }
      fn_reprocessar_taxas_boleto: {
        Args: { p_ano: number; p_filial_id: string; p_mes: number }
        Returns: Json
      }
      fn_saldo_conta: {
        Args: { p_conta_id: string; p_data?: string }
        Returns: number
      }
      get_cron_secret: { Args: Record<PropertyKey, never>; Returns: string }
      has_any_role: { Args: { _user_id: string }; Returns: boolean }
      has_permission: {
        Args: { _permissao: string; _user_id: string }
        Returns: boolean
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      is_admin: { Args: { _user_id: string }; Returns: boolean }
      is_admin_or_financeiro: { Args: { _user_id: string }; Returns: boolean }
      is_admin_or_gestor: { Args: { _user_id: string }; Returns: boolean }
      is_chat_participant: {
        Args: { _conversa_id: string; _user_id: string }
        Returns: boolean
      }
      is_conversa_atendente: {
        Args: { _conversa_id: string; _user_id: string }
        Returns: boolean
      }
      is_conversa_owner: {
        Args: { _conversa_id: string; _user_id: string }
        Returns: boolean
      }
      pode_vender: { Args: { _user_id: string }; Returns: boolean }
      record_login_attempt: {
        Args: { p_email: string; p_ip?: string; p_success: boolean }
        Returns: undefined
      }
      user_has_filial_access: { Args: { _filial_id: string }; Returns: boolean }
    }
    Enums: {
      app_role:
        | "admin"
        | "financeiro"
        | "vendedor"
        | "operacional"
        | "tecnico"
        | "gestor"
      desconto_tipo: "R$" | "%"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: [
        "admin",
        "financeiro",
        "vendedor",
        "operacional",
        "tecnico",
        "gestor",
      ],
      desconto_tipo: ["R$", "%"],
    },
  },
} as const
