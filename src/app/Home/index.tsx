import {
  FlatList,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import { styles } from "./styles";
import { Button } from "@/components/Button";
import { Input } from "@/components/Input";
import { Filter } from "@/components/Filter";
import { FilterStatus } from "@/types/FilterStatus";
import { Item } from "@/components/Item";

const FILTER_STATUS: FilterStatus[] = [FilterStatus.PENDING, FilterStatus.DONE];
const ITEMS = [
  { id: "1", status: FilterStatus.DONE, description: "Comprar Café" },
  {
    id: "2",
    status: FilterStatus.PENDING,
    description: "Enviar relatório mensal",
  },
  { id: "3", status: FilterStatus.DONE, description: "Pagar conta de energia" },
  {
    id: "4",
    status: FilterStatus.PENDING,
    description: "Marcar consulta médica",
  },
  { id: "5", status: FilterStatus.DONE, description: "Estudar SQL" },
  {
    id: "6",
    status: FilterStatus.PENDING,
    description: "Organizar documentos",
  },
  { id: "7", status: FilterStatus.DONE, description: "Lavar o carro" },
  { id: "8", status: FilterStatus.PENDING, description: "Atualizar currículo" },
  { id: "9", status: FilterStatus.DONE, description: "Comprar frutas" },
  {
    id: "10",
    status: FilterStatus.PENDING,
    description: "Revisar código do projeto",
  },
  {
    id: "11",
    status: FilterStatus.DONE,
    description: "Agendar reunião com cliente",
  },
  {
    id: "12",
    status: FilterStatus.PENDING,
    description: "Fazer backup do sistema",
  },
  {
    id: "13",
    status: FilterStatus.DONE,
    description: "Responder e-mails pendentes",
  },
  {
    id: "14",
    status: FilterStatus.PENDING,
    description: "Montar lista de compras",
  },
  {
    id: "15",
    status: FilterStatus.DONE,
    description: "Limpar área de trabalho",
  },
  {
    id: "16",
    status: FilterStatus.PENDING,
    description: "Configurar ambiente de testes",
  },
  { id: "17", status: FilterStatus.DONE, description: "Imprimir documentos" },
  {
    id: "18",
    status: FilterStatus.PENDING,
    description: "Assistir treinamento online",
  },
  {
    id: "19",
    status: FilterStatus.DONE,
    description: "Comprar presente de aniversário",
  },
  {
    id: "20",
    status: FilterStatus.PENDING,
    description: "Planejar viagem de férias",
  },
  {
    id: "21",
    status: FilterStatus.DONE,
    description: "Verificar atualizações do sistema",
  },
  { id: "22", status: FilterStatus.PENDING, description: "Estudar Laravel" },
  {
    id: "23",
    status: FilterStatus.DONE,
    description: "Concluir documentação do projeto",
  },
  {
    id: "24",
    status: FilterStatus.PENDING,
    description: "Trocar lâmpada queimada",
  },
  { id: "25", status: FilterStatus.DONE, description: "Revisar apresentação" },
  {
    id: "26",
    status: FilterStatus.PENDING,
    description: "Testar API em produção",
  },
  {
    id: "27",
    status: FilterStatus.DONE,
    description: "Agendar revisão do carro",
  },
  {
    id: "28",
    status: FilterStatus.PENDING,
    description: "Estudar Python para análise de dados",
  },
  {
    id: "29",
    status: FilterStatus.DONE,
    description: "Atualizar planilha de gastos",
  },
  {
    id: "30",
    status: FilterStatus.PENDING,
    description: "Comprar material de escritório",
  },
];

export default function Home() {
  return (
    <View style={styles.container}>
      <Image style={styles.logo} source={require("@/assets/logo.png")} />

      <View style={styles.form}>
        <Input placeholder="O que você precisa comprar?" />
        <Button title="Entrar" />
      </View>

      <View style={styles.content}>
        <View style={styles.header}>
          {FILTER_STATUS.map((status) => (
            <Filter key={status} status={status} isActive={true} />
          ))}
          <TouchableOpacity style={styles.clearButton}>
            <Text style={styles.clearText}>Limpar</Text>
          </TouchableOpacity>
        </View>

        <FlatList
          showsVerticalScrollIndicator={false}
          ItemSeparatorComponent={() => <View style={styles.separator}></View>}
          contentContainerStyle={styles.listContent}
          ListEmptyComponent={() => <Text style={styles.empty}>Nenhum item aqui</Text>}
          data={[ITEMS]}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <Item
              data={item}
              onRemove={() => console.log("Remover")}
              onStatus={() => console.log("troca status")}
            />
          )}
        />
      </View>
    </View>
  );
}
